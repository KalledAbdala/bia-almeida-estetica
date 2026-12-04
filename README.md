# Bia Almeida | Skin & Beauty

Prévia de uma vitrine online em React para Bia Almeida, com conteúdo baseado no Instagram, no Linktree e no catálogo público de serviços consultado em dezembro de 2026.

## Rodar no computador

1. Instale uma versão atual do Node.js.
2. Abra esta pasta no terminal.
3. Execute `npm install` uma vez.
4. Execute `npm run dev` e abra o endereço local indicado pelo Vite.

## Organização do projeto

- `src/data/client.js`: nome, links, apresentação e informações gerais da cliente.
- `src/data/services.js`: serviços, preços e grupos.
- `src/data/media.js`: nomes, descrições acessíveis e caminhos das fotos e vídeos usados na galeria.
- `src/components/`: cada parte visual da página é um componente independente.
- `src/hooks/useReveal.js`: animação de entrada ao rolar; respeita a preferência por movimento reduzido.
- `src/styles/global.css`: cores, layout responsivo e interações.
- `src/utils/links.js`: valida links externos para aceitar somente endereços HTTPS.
- `public/images/` e `public/videos/`: fotos, artes, logo e vídeos enviados pela cliente.

## Adicionar fotos e vídeos

Coloque os arquivos em `public/images/` ou `public/videos/` e registre caminhos, títulos e textos alternativos em `src/data/media.js`. O retrato de abertura e a marca ficam configurados em `src/data/client.js`. Para vídeos, mantenha `controls`, `playsInline` e `preload="metadata"` para que a pessoa controle a reprodução e o navegador carregue os dados aos poucos.

## Conteúdo e confirmação

Os valores estão no catálogo público consultado e podem mudar. Confirme preços, disponibilidade, descrições, dados de contato e autorização de uso das imagens antes de publicar. O endereço detalhado não foi encontrado, então a prévia mostra apenas Sorocaba/SP. Não há avaliações inventadas: a seção de depoimento resume um relato do destaque público do Instagram.

## Segurança e manutenção

- Conteúdo da cliente fica separado dos componentes para facilitar atualizações.
- Links externos passam por uma validação simples de protocolo HTTPS e abrem com `noopener noreferrer`.
- O carrossel usa GSAP ScrollTrigger para transformar a rolagem vertical em movimento horizontal; outras entradas usam `IntersectionObserver` do navegador.
- A página usa marcação semântica, foco visível, layout adaptável e suporte a `prefers-reduced-motion`.

## Fontes consultadas

- [Instagram @bialmeidab](https://www.instagram.com/bialmeidab/)
- [Linktree da Bia](https://linktr.ee/Bialmeidab)
- [Catálogo de serviços no Canva](https://www.canva.com/design/DAHLdAKXyqM/27h4i-cjSd_1_MCrHpl6gA/view?utm_content=DAHLdAKXyqM&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h87220cb641)
- [Publicação usada como referência de paleta](https://www.instagram.com/p/DZOK8_jgAT6/?img_index=1)
