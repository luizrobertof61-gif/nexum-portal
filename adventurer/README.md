# NEXUM ADVENTURER

Área independente do NEXUM Portal para o assistente com perfil **Aventureiro**.

## Estrutura

- `index.html`: painel principal, navegação dos 15 módulos e seção da base factual.
- `styles.css`: identidade visual escura em preto e violeta, responsiva.
- `app.js`: catálogo dos módulos, busca, filtros, detalhes e carregamento da base.
- `data/sources.json`: registro das fontes e sua finalidade.
- `data/verified-facts.json`: afirmações documentadas, módulos relacionados, status e ressalvas.

## Executar

Sirva a pasta por um servidor estático (GitHub Pages, VS Code Live Server ou equivalente). A base factual é carregada com `fetch()`, portanto abrir o HTML diretamente por `file://` pode bloquear a leitura dos JSON.

## Estado do conteúdo

Os 15 módulos estão organizados e navegáveis. A base inicial contém registros gerais sustentados por fontes oficiais e uma referência comunitária identificada como tal. Isso **não** significa que rotas completas, farms, builds ou mecânicas de todos os bosses estejam auditados.

Frentes de auditoria:
1. Rotas e progressão.
2. Farms, itens e requisitos.
3. Classes, builds, combate e Ultra Bosses.
4. Banco de dados e rastreabilidade das fontes.
5. Documentação, revisão e atualização.

Cada registro deve conter fonte, data de revisão, status e ressalvas. Não publicar taxas, requisitos, recompensas ou estratégias como confirmados sem verificação atual. Dê preferência a fontes oficiais; use wiki/comunidade como apoio e marque a procedência.

## Identidade

Perfil: **Aventureiro**  
Lema: **ONE LEGION • ONE VOID**  
Frase: **JUNTOS SOMOS MAIS FORTES**


## Assistente no portal

A interface de chat está em \`index.html\` e \`chat.js\`. O endpoint seguro está em \`worker/index.js\`. O portal é hospedado como site estático; por isso, a IA precisa de um backend separado.

O chat permanece desativado até configurar e publicar o Cloudflare Worker. Consulte \`worker/README.md\` para pré-requisitos, secrets, origem permitida e custos. Não coloque a chave da OpenAI no repositório.
