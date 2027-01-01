# NEXUM ADVENTURER — serviço de IA (Cloudflare Worker)

Este serviço é o backend do chat do portal estático. A chave da OpenAI fica somente como secret no Worker; nunca coloque a chave no HTML, JavaScript do navegador ou GitHub.

## O que já está preparado

- Endpoint POST para conversar com o Aventureiro.
- Validação por código compartilhado da guilda (NEXUM_ACCESS_CODE).
- Restrição de origem (ALLOWED_ORIGIN).
- Consulta aos arquivos públicos verified-facts.json e sources.json do repositório.
- Pesquisa externa via ferramenta web_search da Responses API.
- Histórico curto enviado pelo navegador (últimas 8 mensagens).
- Limites de tamanho de pergunta e histórico.

## Pré-requisitos para ativar

1. Uma conta Cloudflare (plano gratuito pode servir para começar; limites e disponibilidade devem ser conferidos na conta).
2. Uma chave da OpenAI API com faturamento configurado. A assinatura do ChatGPT não inclui créditos da API.
3. Publicar este Worker e configurar os secrets/vars abaixo.

## Configuração no Cloudflare

Crie um Worker chamado nexum-adventurer-api e cole o conteúdo de index.js.

Em Settings → Variables and Secrets, configure:

- Secret OPENAI_API_KEY: chave da OpenAI API.
- Secret NEXUM_ACCESS_CODE: código privado que será compartilhado apenas com os membros autorizados.
- Variable ALLOWED_ORIGIN: https://luizrobertof61-gif.github.io (ou a origem real do domínio publicado).
- Variable opcional OPENAI_MODEL: gpt-6.3-astra (se sua conta API não tiver acesso a esse modelo, substitua por um modelo disponível).

Depois de publicar, copie a URL HTTPS do Worker.

## Ligar o portal ao Worker

Abra adventurer/chat-config.js e substitua WORKER_ENDPOINT pela URL do Worker terminada em /.

## Acesso da guilda

O chat pede um código de acesso compartilhado. Defina um código forte e distribua-o somente aos membros autorizados. Se o código vazar, altere o secret NEXUM_ACCESS_CODE no Worker e distribua o novo código.

Este protótipo não é autenticação individual nem valida automaticamente a lista de membros do Discord. Para uma versão com controle individual, será necessário configurar OAuth do Discord e validar a participação/cargo no servidor.

## Custos e segurança

- As chamadas à OpenAI API são cobradas separadamente da assinatura do ChatGPT.
- A pesquisa web pode acrescentar custo/uso.
- Não há limite de gasto automático neste código. Configure limites e alertas no painel da OpenAI antes de divulgar o acesso.
- Nunca envie senhas do jogo, tokens ou códigos de autenticação.
- Não publique secrets em repositórios.
- Antes de uso amplo, adicione rate limiting e monitoração de uso por membro.

## Estado

Preparado, mas inativo até que o Worker seja publicado e os secrets sejam configurados. O portal estático no GitHub Pages não executa código de servidor por conta própria.