# Upper Fit Academia

Redesign institucional em Next.js App Router, React, TypeScript e Tailwind CSS. A aplicação exporta as páginas para hospedagem estática.

## Desenvolvimento

Use Node.js 20.9 ou superior. Instale com `npm ci`, inicie o ambiente com `npm run dev` e gere a exportação com `npm run build`. O HTML e os ativos gerados ficam em `out/`. Sirva essa pasta via HTTP para testar a versão de produção localmente.

## Conteúdo e integrações

- `src/data/business.ts` centraliza dados institucionais. O CREF PJ e o link da Felizzetti Studios aparecem ao configurar `NEXT_PUBLIC_CREF_PJ` e `NEXT_PUBLIC_STUDIO_URL`. Para produção, configure `NEXT_PUBLIC_SITE_ORIGIN` antes do build.
- `src/data/plans.ts` centraliza as sete ofertas e destinos de contratação da EVO. Links vazios mantêm a contratação online indisponível.
- `src/data/schedule.ts` contém as aulas, com fonte e estado de validação. São 52 ocorrências em Coletivas, 13 em Lutas e 5 em Spinning. Yoga foi preservado na grade de Lutas de segunda às 09:00.
- `src/data/environments.ts` registra as imagens, legendas e descrições. Use o catálogo para adicionar fotos quando a academia fornecer o material de musculação.
- A abertura da Home em `src/components/ui/upper-fit-hero.tsx` adapta a transição do Hardware Hero da Clevision. Após a abertura, `HeroBanners` alterna os dois MP4 em reprodução silenciosa. Com movimento reduzido, economia de dados ou falha de reprodução, as imagens de capa ficam disponíveis.
- A página Academia reúne a galeria de áreas comuns e as doze fotos de musculação e cardio organizadas em `src/data/training-photos.ts`.
- Domínio oficial de produção pendente. O endereço do ChatGPT Sites é de prévia e a configuração oficial deve ser preenchida em `NEXT_PUBLIC_SITE_ORIGIN` quando for confirmada.
- O formulário valida campos e prepara uma mensagem para WhatsApp. Ao configurar `NEXT_PUBLIC_CONTACT_ENDPOINT`, o formulário usa POST HTML para esse endpoint. O serviço deve validar os campos, controlar abuso, cuidar da privacidade e devolver um resultado real do processamento.
- Os componentes Orb e PixelCard são adaptações dos códigos React Bits fornecidos no briefing. O Orb fica na seção de visitas. O PixelCard é aplicado a todos os cards de planos. Em telas de toque e com movimento reduzido, os efeitos animados dão lugar à apresentação estática. O Orb mantém um fallback visual quando WebGL2 não está disponível.
- Archivo e Figtree são servidas localmente por meio dos pacotes Fontsource.

## Validação comercial antes do lançamento

Confirmar a vigência dos valores, a forma de cobrança quando a fonte indica apenas prazo, a disponibilidade da oferta Upper Família e a vigência da grade. Confirmar CREF PJ, URL oficial da agência, destinos EVO e configurações de lançamento.

## Verificações

Rode `npm run build` e `npm run typecheck`. A automação em `verify.mjs` serve a pasta `out/`, verifica as cinco rotas e exercita os fluxos principais. Ela usa um Chromium com Playwright instalado. As variáveis opcionais `UPPER_PLAYWRIGHT`, `UPPER_BROWSER` e `UPPER_QA_DIR` configuram o caminho do módulo, do navegador e o destino das capturas. Execute com `node --test verify.mjs`.


