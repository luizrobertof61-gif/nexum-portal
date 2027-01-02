function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  res.end(JSON.stringify(body));
}

function decodeEntities(value) {
  return value.replace(/&nbsp;|&#160;/gi, " ").replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&#(\\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}
function plainText(html) {
  return decodeEntities(html.replace(/<script[\\s\\S]*?<\\/script>/gi, " ")
    .replace(/<style[\\s\\S]*?<\\/style>/gi, " ").replace(/<[^>]+>/g, "\\n")
    .replace(/[\\t\\r ]+/g, " ")).replace(/\\n\\s*\\n+/g, "\\n").trim();
}
function field(text, label) {
  const match = text.match(new RegExp("(?:^|\\n)\\s*" + label + "\\s*:\\s*([^\\n]+)", "i"));
  return match ? match[1].trim() : null;
}
function normalize(value) {
  return String(value || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().trim();
}

// Catálogo inicial: somente itens já documentados nos guias práticos do portal.
// Pontuação de destaque não significa raridade nem valor financeiro.
const itemCatalog = [
  { name: "Blade of Awe", aliases: ["blade of awe"], category: "weapon", hardFarm: true, points: 92 },
  { name: "Armor of Awe", aliases: ["armor of awe"], category: "armor", hardFarm: true, points: 92 }
];
function calculateRareScore(character) {
  const observed = [character.weapon, character.armor, character.helm, character.cape, character.pet, character.misc].filter(Boolean);
  const matches = itemCatalog.filter(item => observed.some(value => normalize(value).includes(normalize(item.name))));
  const categories = [];
  if (character.className) categories.push({ id: "classes", label: "Classes", weight: 25, score: 50, basis: "Classe atualmente equipada; ainda sem catálogo de classes." });
  if (character.weapon) {
    const match = matches.find(item => item.category === "weapon");
    categories.push({ id: "weapons", label: "Armas", weight: 20, score: match ? match.points : 40, basis: match ? match.name + " reconhecida no catálogo inicial." : "Arma visível; item ainda não catalogado." });
  }
  const farmMatches = matches.filter(item => item.hardFarm);
  if (farmMatches.length) categories.push({ id: "hardFarms", label: "Hard farms", weight: 20, score: 85, basis: farmMatches.map(item => item.name).join(", ") + " reconhecido(s) como farm documentado." });
  if (character.armor) {
    const match = matches.find(item => item.category === "armor");
    categories.push({ id: "armor", label: "Armaduras e conjuntos", weight: 15, score: match ? match.points : 40, basis: match ? match.name + " reconhecida no catálogo inicial." : "Armadura visível; item ainda não catalogado." });
  }
  const totalWeight = categories.reduce((sum, item) => sum + item.weight, 0);
  const score = totalWeight ? Math.round(categories.reduce((sum, item) => sum + item.score * item.weight, 0) / totalWeight) : null;
  const classification = score === null ? null : score >= 85 ? "Ultra" : score >= 70 ? "Top" : score >= 55 ? "Mística" : score >= 40 ? "Aventureiro" : "Em evolução";
  return {
    value: score, classification, status: "preliminary",
    coverage: totalWeight, evaluatedCategories: categories,
    unavailableCategories: ["Badges e conquistas", "Raridades e itens especiais"],
    recognizedItems: matches.map(item => item.name),
    note: "Pontuação provisória baseada somente na classe e nos equipamentos visíveis na Charpage. Itens não catalogados recebem avaliação neutra; banco, inventário completo e badges não são consultados."
  };
}

export default async function handler(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return send(res, 405, { error: "Método não permitido." }); }
  const nick = String(req.query?.nick || "").trim();
  if (!nick || nick.length > 40 || !/^[\\p{L}\\p{N} _.'-]+$/u.test(nick)) return send(res, 400, { error: "Informe um nickname válido do AQW." });
  const url = "https://account.aq.com/CharPage?id=" + encodeURIComponent(nick);
  try {
    const response = await fetch(url, { headers: { "Accept": "text/html,application/xhtml+xml", "User-Agent": "Mozilla/5.0 (compatible; NEXUM-RareScore/1.0)" }, signal: AbortSignal.timeout(12000) });
    if (response.status === 404) return send(res, 404, { error: "A Charpage não encontrou esse personagem. Confira o nickname." });
    if (!response.ok) return send(res, 502, { error: "A página da Artix respondeu com erro (" + response.status + "). Tente novamente mais tarde." });
    const html = await response.text();
    const text = plainText(html);
    if (/not found|character not found|no character was found/i.test(text)) return send(res, 404, { error: "A Charpage não encontrou esse personagem. Confira o nickname." });
    const character = {
      nickname: field(text, "Name") || nick, level: field(text, "Level"), className: field(text, "Class"),
      weapon: field(text, "Weapon"), armor: field(text, "Armor"), helm: field(text, "Helm"),
      cape: field(text, "Cape"), pet: field(text, "Pet"), misc: field(text, "Misc"),
      faction: field(text, "Faction"), guild: field(text, "Guild")
    };
    if (!character.level && !character.className) return send(res, 502, { error: "A Charpage foi acessada, mas o formato da página não permitiu ler os dados do personagem.", charpageUrl: url });
    const score = calculateRareScore(character);
    return send(res, 200, {
      ok: true, source: "Charpage pública da Artix", charpageUrl: url, character,
      inventory: { status: "not_read", message: "Não consultado. O cálculo usa somente equipamento atualmente visível." },
      achievements: { status: "not_read", message: "Badges não entram nesta versão provisória." },
      score, note: score.note
    });
  } catch (error) {
    return send(res, 502, { error: error?.name === "TimeoutError" ? "A consulta à Charpage demorou demais. Tente novamente." : "Não foi possível consultar a Charpage agora. Tente novamente mais tarde." });
  }
}
