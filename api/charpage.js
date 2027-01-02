function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  res.end(JSON.stringify(body));
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function plainText(html) {
  return decodeEntities(
    html
      .replace(/<script[\\s\\S]*?<\\/script>/gi, " ")
      .replace(/<style[\\s\\S]*?<\\/style>/gi, " ")
      .replace(/<[^>]+>/g, "\\n")
      .replace(/[\\t\\r ]+/g, " ")
  ).replace(/\\n\\s*\\n+/g, "\\n").trim();
}

function field(text, label) {
  const escaped = label.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");
  const match = text.match(new RegExp("(?:^|\\n)\\s*" + escaped + "\\s*:\\s*([^\\n]+)", "i"));
  return match ? match[1].trim() : null;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Método não permitido." });
  }

  const nick = String(req.query?.nick || "").trim();
  if (!nick || nick.length > 40 || !/^[\\p{L}\\p{N} _.'-]+$/u.test(nick)) {
    return send(res, 400, { error: "Informe um nickname válido do AQW." });
  }

  const url = "https://account.aq.com/CharPage?id=" + encodeURIComponent(nick);

  try {
    const response = await fetch(url, {
      headers: {
        "Accept": "text/html,application/xhtml+xml",
        "User-Agent": "Mozilla/5.0 (compatible; NEXUM-RareScore/1.0)"
      },
      signal: AbortSignal.timeout(12000)
    });

    if (response.status === 404) {
      return send(res, 404, { error: "A Charpage não encontrou esse personagem. Confira o nickname." });
    }
    if (!response.ok) {
      return send(res, 502, { error: "A página da Artix respondeu com erro (" + response.status + "). Tente novamente mais tarde." });
    }

    const html = await response.text();
    const text = plainText(html);

    if (/not found|character not found|no character was found/i.test(text)) {
      return send(res, 404, { error: "A Charpage não encontrou esse personagem. Confira o nickname." });
    }

    const data = {
      nickname: field(text, "Name") || nick,
      level: field(text, "Level"),
      className: field(text, "Class"),
      weapon: field(text, "Weapon"),
      armor: field(text, "Armor"),
      helm: field(text, "Helm"),
      cape: field(text, "Cape"),
      pet: field(text, "Pet"),
      misc: field(text, "Misc"),
      faction: field(text, "Faction"),
      guild: field(text, "Guild")
    };

    if (!data.level && !data.className) {
      return send(res, 502, {
        error: "A Charpage foi acessada, mas o formato da página não permitiu ler os dados do personagem. Nenhuma pontuação foi calculada.",
        charpageUrl: url
      });
    }

    return send(res, 200, {
      ok: true,
      source: "Charpage pública da Artix",
      charpageUrl: url,
      character: data,
      inventory: { status: "not_read", message: "A lista de inventário carrega separadamente na Charpage e ainda não foi integrada." },
      achievements: { status: "not_read", message: "As badges carregam separadamente na Charpage e ainda não foram integradas." },
      score: null,
      classification: null,
      note: "Consulta básica da Charpage. O RareScore só será calculado quando inventário, badges e base de critérios forem validados."
    });
  } catch (error) {
    return send(res, 502, {
      error: error?.name === "TimeoutError"
        ? "A consulta à Charpage demorou demais. Tente novamente."
        : "Não foi possível consultar a Charpage agora. Tente novamente mais tarde."
    });
  }
}
