(() => {
  const config = window.NEXUM_ADVENTURER_CONFIG || {};
  const form = document.querySelector("#adventurer-chat-form");
  if (!form) return;

  const endpoint = String(config.WORKER_ENDPOINT || "").trim();
  const codeInput = document.querySelector("#adventurer-access-code");
  const messageInput = document.querySelector("#adventurer-message");
  const messages = document.querySelector("#adventurer-messages");
  const sendButton = document.querySelector("#adventurer-send");
  const status = document.querySelector("#adventurer-chat-status");
  const history = [];

  function addMessage(role, text, sources = []) {
    const article = document.createElement("article");
    article.className = "chat-message " + (role === "user" ? "user" : "assistant");
    const label = document.createElement("span");
    label.className = "chat-role";
    label.textContent = role === "user" ? "VOCÊ" : "AVENTUREIRO";
    const content = document.createElement("p");
    content.textContent = text;
    article.append(label, content);
    if (sources.length) {
      const sourceBox = document.createElement("div");
      sourceBox.className = "chat-sources";
      const heading = document.createElement("strong");
      heading.textContent = "FONTES CONSULTADAS";
      sourceBox.append(heading);
      sources.forEach(source => {
        if (!source.url || !/^https?:\/\//i.test(source.url)) return;
        const link = document.createElement("a");
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = source.title || source.url;
        sourceBox.append(link);
      });
      article.append(sourceBox);
    }
    messages.append(article);
    messages.scrollTop = messages.scrollHeight;
  }

  function setStatus(text, kind = "") {
    status.textContent = text;
    status.dataset.kind = kind;
  }

  if (!endpoint) {
    setStatus("Chat preparado. A ativação depende da publicação segura do serviço de IA.", "pending");
    sendButton.disabled = true;
    messageInput.disabled = true;
    codeInput.disabled = true;
    return;
  }

  // O endpoint está configurado: liberar a interface para o membro informar
  // o código compartilhado e enviar sua pergunta.
  codeInput.disabled = false;
  messageInput.disabled = false;
  sendButton.disabled = false;
  setStatus("Chat disponível. Informe o código de acesso da guilda para começar.", "pending");

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const message = messageInput.value.trim();
    const code = codeInput.value.trim();
    if (!message) return;
    if (!code) {
      setStatus("Informe o código de acesso fornecido pela administração da NEXUM.", "error");
      codeInput.focus();
      return;
    }

    addMessage("user", message);
    history.push({ role: "user", content: message });
    messageInput.value = "";
    sendButton.disabled = true;
    setStatus("O Aventureiro está consultando a base e as fontes...", "loading");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-nexum-access-code": code
        },
        body: JSON.stringify({ message, history: history.slice(0, -1).slice(-8) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível consultar o Aventureiro.");
      addMessage("assistant", data.answer, data.sources || []);
      history.push({ role: "assistant", content: data.answer });
      setStatus("Resposta concluída. Confira as fontes quando houver links.", "success");
    } catch (error) {
      setStatus(error.message || "Falha de conexão. Tente novamente.", "error");
    } finally {
      sendButton.disabled = false;
      messageInput.focus();
    }
  });
})();