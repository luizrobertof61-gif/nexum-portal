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
  const availability = document.querySelector("#adventurer-availability");
  const availabilityText = document.querySelector("#adventurer-availability-text");

  function setAvailability(state, label) {
    if (!availability || !availabilityText) return;
    availability.dataset.state = state;
    availabilityText.textContent = label;
  }

  const cooldownKey = "nexum-adventurer-cooldown-until";
  let cooldownTimer = null;
  function formatRemaining(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return [hours, minutes, seconds].map(value => String(value).padStart(2, "0")).join(":");
  }
  function startCooldown(retryAt) {
    const until = Number(retryAt);
    if (!Number.isFinite(until) || until <= Date.now()) return false;
    try { localStorage.setItem(cooldownKey, String(until)); } catch {}
    if (cooldownTimer) clearInterval(cooldownTimer);
    const update = () => {
      const remaining = until - Date.now();
      if (remaining <= 0) {
        clearInterval(cooldownTimer);
        cooldownTimer = null;
        try { localStorage.removeItem(cooldownKey); } catch {}
        setAvailability("unknown", "Previsão encerrada — aguardando teste");
        setStatus("O prazo estimado terminou. A disponibilidade só será confirmada após uma nova consulta.", "pending");
        return;
      }
      setAvailability("down", "Indisponível");
      setStatus("Previsão de retorno em " + formatRemaining(remaining) + " (HH:MM:SS).", "error");
    };
    update();
    cooldownTimer = setInterval(update, 1000);
    return true;
  }

  try {
    const savedCooldown = Number(localStorage.getItem(cooldownKey));
    if (savedCooldown > Date.now()) startCooldown(savedCooldown);
    else localStorage.removeItem(cooldownKey);
  } catch {}

  const history = [];

  function inlineMarkup(value) {
    let text = String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    text = text.replace(/\u0060([^\u0060]+)\u0060/g, "<code>$1</code>");
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return text;
  }

  function renderMarkdown(target, markdown) {
    const lines = String(markdown || "").replace(/\r/g, "").split("\n");
    let paragraph = [];
    let list = null;
    let code = false;
    let codeLines = [];

    const flushParagraph = () => {
      if (!paragraph.length) return;
      const p = document.createElement("p");
      p.innerHTML = inlineMarkup(paragraph.join(" "));
      target.append(p);
      paragraph = [];
    };
    const closeList = () => { list = null; };
    const flushCode = () => {
      const pre = document.createElement("pre");
      const codeEl = document.createElement("code");
      codeEl.textContent = codeLines.join("\n");
      pre.append(codeEl);
      target.append(pre);
      codeLines = [];
    };

    const splitTableRow = line => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
    const isTableDivider = line => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);

    for (let index = 0; index < lines.length; index++) {
      const line = lines[index];
      if (line.includes("|") && index + 1 < lines.length && isTableDivider(lines[index + 1])) {
        flushParagraph(); closeList();
        const headers = splitTableRow(line);
        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const headRow = document.createElement("tr");
        headers.forEach(value => {
          const th = document.createElement("th");
          th.innerHTML = inlineMarkup(value);
          headRow.append(th);
        });
        thead.append(headRow);
        table.append(thead);
        const tbody = document.createElement("tbody");
        index += 2;
        while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
          const cells = splitTableRow(lines[index]);
          const row = document.createElement("tr");
          headers.forEach((_, cellIndex) => {
            const td = document.createElement("td");
            td.innerHTML = inlineMarkup(cells[cellIndex] || "");
            row.append(td);
          });
          tbody.append(row);
          index++;
        }
        table.append(tbody);
        target.append(table);
        index--;
        continue;
      }
      if (line.trim().startsWith("\u0060\u0060\u0060")) {
        flushParagraph(); closeList();
        if (code) flushCode();
        code = !code;
        continue;
      }
      if (code) { codeLines.push(line); continue; }

      const heading = line.match(/^\s{0,3}(#{1,3})\s+(.+)$/);
      const bullet = line.match(/^\s*[-*+]\s+(.+)$/);
      const numbered = line.match(/^\s*\d+[.)]\s+(.+)$/);
      const quote = line.match(/^\s*>\s?(.*)$/);
      if (!line.trim() || /^\s*[-*_]{3,}\s*$/.test(line)) {
        flushParagraph(); closeList();
        if (line.trim()) { const hr = document.createElement("hr"); target.append(hr); }
        continue;
      }
      if (heading) {
        flushParagraph(); closeList();
        const el = document.createElement(heading[1].length === 1 ? "h2" : heading[1].length === 2 ? "h3" : "h4");
        el.innerHTML = inlineMarkup(heading[2]); target.append(el); continue;
      }
      if (bullet || numbered) {
        flushParagraph();
        const type = bullet ? "ul" : "ol";
        if (!list || list.tagName.toLowerCase() !== type) {
          closeList(); list = document.createElement(type); target.append(list);
        }
        const li = document.createElement("li");
        li.innerHTML = inlineMarkup((bullet || numbered)[1]); list.append(li); continue;
      }
      if (quote) {
        flushParagraph(); closeList();
        const el = document.createElement("blockquote");
        el.innerHTML = inlineMarkup(quote[1]); target.append(el); continue;
      }
      closeList(); paragraph.push(line.trim());
    }
    flushParagraph();
    if (code) flushCode();
  }

  function addMessage(role, text, sources = []) {
    const article = document.createElement("article");
    article.className = "chat-message home-chat-message " + (role === "user" ? "user" : "assistant");
    const label = document.createElement("span");
    label.className = "chat-role";
    label.textContent = role === "user" ? "VOCÊ" : "AVENTUREIRO";
    const content = document.createElement("div");
    content.className = "chat-content";
    renderMarkdown(content, text);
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
      if (sourceBox.querySelector("a")) article.append(sourceBox);
    }
    messages.append(article);
    messages.scrollTop = messages.scrollHeight;
  }

  function setStatus(text, kind = "") {
    status.textContent = text;
    status.dataset.kind = kind;
  }

  if (!endpoint) {
    setAvailability("down", "Indisponível");
    setStatus("Serviço não configurado.", "error");
    sendButton.disabled = true;
    messageInput.disabled = true;
    codeInput.disabled = true;
    return;
  }

  codeInput.disabled = false;
  messageInput.disabled = false;
  sendButton.disabled = false;
  if (!cooldownTimer) {
    setAvailability("unknown", "Aguardando primeira consulta");
    setStatus("Informe o código de acesso para começar.", "pending");
  }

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
    setAvailability("loading", "Verificando...");
    setStatus("Consultando...", "loading");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json", "x-nexum-access-code": code },
        body: JSON.stringify({ message, history: history.slice(0, -1).slice(-8) })
      });
      const responseText = await response.text();
      let data = {};
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        const detail = responseText.replace(/<[^>]*>/g, " ").replace(/\\s+/g, " ").trim().slice(0, 180);
        throw new Error("O servidor do Aventureiro retornou uma resposta inválida (HTTP " + response.status + "). " + (detail || "Tente novamente em instantes."));
      }
      if (!response.ok) {
        if (response.status === 429) {
          if (!startCooldown(data.retryAt)) {
            setAvailability("down", "Indisponível");
            setStatus("Sem cota no momento. O provedor não informou uma previsão de renovação.", "error");
          }
        } else if (response.status === 401) {
          setAvailability("unknown", "Serviço respondendo");
        } else {
          setAvailability("down", "Indisponível");
        }
        const friendly = data.error || "Não foi possível consultar o Aventureiro.";
        throw new Error(friendly);
      }
      addMessage("assistant", data.answer, data.sources || []);
      history.push({ role: "assistant", content: data.answer });
      if (cooldownTimer) clearInterval(cooldownTimer);
      cooldownTimer = null;
      try { localStorage.removeItem(cooldownKey); } catch {}
      setAvailability("up", "Disponível");
      setStatus("Resposta enviada.", "success");
    } catch (error) {
      // Mantém a pergunta para que o jogador possa reenviar depois de uma falha temporária.
      if (!messageInput.value) messageInput.value = message;
      if (cooldownTimer) {
        // A contagem regressiva já está sendo exibida por startCooldown().
      } else {
        if (/código de acesso inválido/i.test(error.message || "")) {
          setAvailability("unknown", "Serviço respondendo");
        } else {
          setAvailability("down", "Indisponível");
        }
        setStatus(error.message || "Falha de conexão.", "error");
      }
    } finally {
      sendButton.disabled = false;
      messageInput.focus();
    }
  });
})();
