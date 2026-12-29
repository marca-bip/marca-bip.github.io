/* =========================================================================
   design-system/config.js — conteúdo da página do Design System completo.

   Espelha a biblioteca do Figma "BIP Design System — Library" (leitura de
   29/12/2026). O Figma é a fonte de verdade: se um valor mudar lá, mude aqui.
   Os componentes da página são desenhados a partir destes tokens, então basta
   alterar o valor em `core` ou `semantic` para a página inteira acompanhar.

   Mesmas regras de js/config.js: texto sempre { pt, en } e nunca `export`.
   ========================================================================= */

window.DS = {

  /* ------------------------------------------------------------- tokens -- */
  core: {
    cor: {
      green:  { 50:"#E6F4EC",100:"#B0DCC3",200:"#8ACBA5",300:"#54B37C",400:"#33A563",500:"#008E3C",600:"#008137",700:"#00652B",800:"#004E21",900:"#003C19" },
      blue:   { 50:"#E6E9F0",100:"#B0BAD1",200:"#8A99BA",300:"#556A9B",400:"#344D87",500:"#012169",600:"#011E60",700:"#01174B",800:"#01123A",900:"#000E2C" },
      yellow: { 50:"#FFFCE6",100:"#FFF4B0",200:"#FFEF8A",300:"#FEE854",400:"#FEE433",500:"#FEDD00",600:"#E7C900",700:"#B49D00",800:"#8C7A00",900:"#6B5D00" },
      neutral:{ ink:"#16161A","ink-2":"#3A3F47","ink-3":"#8E98A8",line:"#EDEEF2","line-2":"#D9DDE6",surface:"#F5F6FA",white:"#FFFFFF" },
      brand:  { simbolo:"#009739","verde-bip":"#008E3C",descritor:"#00652B" },
    },
    // space/0 a space/60, de 2 em 2 (31 tokens). Aqui, os múltiplos de 8.
    space:   [8, 16, 24, 32, 40, 48, 56],
    radius:  { xs:4, sm:8, md:14, lg:24, pill:999 },
    stroke:  { thin:1, thick:1.5 },
    control: { xs:24, sm:32, md:48 },
    layout:  { "content-max":1248, "measure-max":680 },
  },

  // Cada token semântico aponta para um token core. Nenhum tem cor própria.
  semantic: {
    surface: {
      page:"neutral/white", subtle:"neutral/surface", brand:"green/500", "brand-strong":"green/700", "brand-subtle":"green/50",
      action:"blue/500", "action-hover":"blue/600", "action-subtle":"blue/50", accent:"yellow/500", "accent-hover":"yellow/400",
      approved:"green/50", review:"yellow/50", building:"blue/50",
    },
    text: {
      primary:"neutral/ink", secondary:"neutral/ink-2", muted:"neutral/ink-3", heading:"blue/500", brand:"green/700", action:"blue/500",
      "on-brand":"neutral/white", "on-action":"neutral/white", "on-accent":"neutral/ink",
      approved:"green/700", review:"yellow/900", building:"blue/400",
    },
    border: {
      subtle:"neutral/line", default:"neutral/line-2", strong:"blue/500",
      approved:"green/200", review:"yellow/300", building:"blue/100",
    },
    data: {
      "stage-1":"green/300", "stage-2":"green/500", "stage-3":"green/700", "stage-4":"green/900",
      neutral:"neutral/ink-3", accent:"blue/400", "accent-alt":"yellow/500",
    },
  },

  /* [nome, tamanho desktop, entrelinha, tamanho mobile, entrelinha, tracking %] */
  tipografia: [
    ["display", 56, 60, 32, 36, -2],
    ["h1",      40, 48, 26, 32, -1.5],
    ["h2",      30, 36, 22, 28, -1],
    ["lead",    22, 32, 18, 26, -0.5],
    ["body",    16, 26, 16, 26, 0],
    ["small",   14, 20, 14, 20, 0],
    ["chip",    12, 16, 12, 16, 8],
  ],

  /* [nome, largura de tela, margem lateral] */
  telas: [["sm", "390", 24], ["md", "768", 48], ["lg", "1024", 64], ["xl", "1440", 96], ["2xl", "1920+", 128]],

  sombras: [
    { nome:"shadow/sm", css:"0 2px 10px rgba(1,33,105,.06)" },
    { nome:"shadow/md", css:"0 12px 40px rgba(1,33,105,.10)" },
  ],

  // Pares texto × fundo. A razão de contraste é calculada na própria página.
  contraste: [
    ["text/primary", "surface/page"], ["text/secondary", "surface/page"], ["text/brand", "surface/page"],
    ["text/on-action", "surface/action"], ["text/on-accent", "surface/accent"],
    ["text/approved", "surface/approved"], ["text/review", "surface/review"], ["text/building", "surface/building"],
    ["text/on-brand", "surface/brand"], ["text/muted", "surface/page"],
  ],

  estagios: [
    { kind:"stage-1", token:"data/stage-1", rot:{ pt:"Em estruturação", en:"In structuring" } },
    { kind:"stage-2", token:"data/stage-2", rot:{ pt:"Pronto para investimento", en:"Investment-ready" } },
    { kind:"stage-3", token:"data/stage-3", rot:{ pt:"Em articulação", en:"Under articulation" } },
    { kind:"stage-4", token:"data/stage-4", rot:{ pt:"Em implementação", en:"In implementation" } },
    { kind:"refused", token:"data/neutral", rot:{ pt:"Recusado", en:"Declined" } },
  ],
  estados: [
    { kind:"approved", rot:{ pt:"Aprovado", en:"Approved" } },
    { kind:"review",   rot:{ pt:"Em revisão", en:"Under review" } },
    { kind:"building", rot:{ pt:"Em construção", en:"In progress" } },
  ],

  /* -------------------------------------------------------------- textos -- */
  textos: {
    titulo: { pt:"Design System", en:"Design System" },
    sub: {
      pt:"As decisões de cor, tipografia e espaço da marca BIP, prontas para uso em telas.",
      en:"BIP's brand decisions on color, typography and space, ready for use on screens.",
    },
    numeros: [
      ["128", { pt:"variáveis", en:"variables" }],
      ["16",  { pt:"estilos de texto", en:"text styles" }],
      ["2",   { pt:"sombras", en:"shadows" }],
      ["8",   { pt:"componentes", en:"components" }],
    ],
    indice: { pt:"Nesta página", en:"On this page" },
    irParaTopo: { pt:"Voltar ao topo", en:"Back to top" },
    copiado: { pt:"Copiado", en:"Copied" },
    copiar: { pt:"Clique para copiar", en:"Click to copy" },

    estrutura: {
      titulo: { pt:"Como funciona", en:"How it works" },
      texto: {
        pt:"O sistema tem duas camadas de variáveis. A camada core guarda os valores; a semantic diz para que cada valor serve. A cor de um componente vem sempre da camada semantic, nunca de um código solto.",
        en:"The system has two layers of variables. The core layer holds the values; the semantic layer says what each value is for. A component's color always comes from the semantic layer, never from a loose code.",
      },
      passos: [
        { tag:"core", titulo:{ pt:"O valor", en:"The value" }, exemplo:"color/blue/500", texto:{ pt:"90 variáveis de cor, espaço, raio, traço, altura, layout e fonte.", en:"90 variables for color, space, radius, stroke, height, layout and typeface." } },
        { tag:"semantic", titulo:{ pt:"O papel", en:"The role" }, exemplo:"surface/action", texto:{ pt:"38 variáveis de superfície, texto, borda e dado. Cada uma aponta para um valor core.", en:"38 variables for surface, text, border and data. Each one points to a core value." } },
        { tag:{ pt:"componente", en:"component" }, titulo:{ pt:"O uso", en:"The use" }, exemplo:"Button / primary", texto:{ pt:"8 componentes montados só com variáveis e estilos do sistema.", en:"8 components built only with the system's variables and styles." } },
      ],
    },

    cores: {
      titulo: { pt:"Cores", en:"Color" },
      texto: { pt:"As escalas são as do Manual da Marca. O tom 500 é a cor oficial. Clique em um tom para copiar o código.", en:"The scales come from the Brand Manual. Tone 500 is the official color. Click a tone to copy its code." },
      core: { pt:"Valores: core", en:"Values: core" },
      semantic: { pt:"Papéis: semantic", en:"Roles: semantic" },
      grupos: {
        green:{ pt:"Verde", en:"Green" }, blue:{ pt:"Azul", en:"Blue" }, yellow:{ pt:"Amarelo", en:"Yellow" },
        neutral:{ pt:"Neutros", en:"Neutrals" }, brand:{ pt:"Marca", en:"Brand" },
        surface:{ pt:"Superfície", en:"Surface" }, text:{ pt:"Texto", en:"Text" }, border:{ pt:"Borda", en:"Border" }, data:{ pt:"Dado", en:"Data" },
      },
      regras: [
        { pt:"Ação é azul. O verde institucional identifica a marca, não o botão.", en:"Action is blue. The institutional green identifies the brand, not the button." },
        { pt:"Amarelo é ponto focal, em uso pontual. O texto sobre ele é sempre escuro.", en:"Yellow is a focal point, used sparingly. Text on it is always dark." },
        { pt:"Os estados se chamam aprovado, em revisão e em construção. Não há cor de alarme.", en:"States are named approved, under review and in progress. There is no alarm color." },
      ],
    },

    tipografia: {
      titulo: { pt:"Tipografia", en:"Typography" },
      texto: {
        pt:"A interface usa Arimo, em Regular e Bold. As peças de marca seguem com a família Arial, conforme o Manual. As duas têm a mesma largura por caractere, então o texto ocupa o mesmo espaço.",
        en:"The interface uses Arimo, in Regular and Bold. Brand materials keep the Arial family, as set in the Manual. Both share the same character widths, so text takes up the same space.",
      },
      frase: { pt:"Evidência, não promessa", en:"Evidence, not promise" },
      colunas: [{ pt:"Estilo", en:"Style" }, { pt:"Amostra", en:"Sample" }, { pt:"Desktop", en:"Desktop" }, { pt:"Mobile", en:"Mobile" }, { pt:"Espaço entre letras", en:"Letter spacing" }],
      nota: {
        pt:"Tamanho / entrelinha, em pixels. Há ainda dois estilos em Bold para desktop: body-bold, usado nos botões, e chip-bold, usado nos chips e tags. Se a Arimo não estiver instalada no seu computador, as amostras aparecem em Arial.",
        en:"Size / line height, in pixels. There are also two Bold styles for desktop: body-bold, used in buttons, and chip-bold, used in chips and tags. If Arimo is not installed on your computer, the samples appear in Arial.",
      },
    },

    espaco: {
      titulo: { pt:"Espaço e forma", en:"Space and shape" },
      texto: { pt:"O espaçamento segue uma grade de 8 pixels, com ajuste fino de 2 em 2: são 31 medidas, de space/0 a space/60.", en:"Spacing follows an 8-pixel grid, with fine adjustment in steps of 2: 31 measures, from space/0 to space/60." },
      grade: { pt:"Espaçamento", en:"Spacing" },
      raio: { pt:"Raio dos cantos", en:"Corner radius" },
      altura: { pt:"Altura de controle", en:"Control height" },
      sombra: { pt:"Sombra", en:"Shadow" },
      sombraNota: { pt:"A sombra é tingida com o Azul BIP, nunca cinza.", en:"The shadow is tinted with BIP Blue, never gray." },
      telas: { pt:"Margens por tamanho de tela", en:"Margins by screen size" },
      telasCol: [{ pt:"Tela", en:"Screen" }, { pt:"Largura", en:"Width" }, { pt:"Margem lateral", en:"Side margin" }],
      telasNota: { pt:"O conteúdo tem no máximo 1248 pixels de largura, e o texto corrido, 680.", en:"Content is at most 1248 pixels wide, and running text, 680." },
      usos: { xs:{ pt:"Tag e barra de dados", en:"Tag and data bar" }, sm:{ pt:"Chips", en:"Chips" }, md:{ pt:"Botão e linha de tabela", en:"Button and table row" } },
    },

    componentes: {
      titulo: { pt:"Componentes", en:"Components" },
      texto: { pt:"Oito peças, com os mesmos nomes da biblioteca no Figma. Os textos dentro delas são marcadores de posição.", en:"Eight pieces, with the same names as in the Figma library. The text inside them is placeholder copy." },
      rotulos: {
        botao:{ pt:"Botão", en:"Button" }, categoria:{ pt:"Categoria", en:"Category" }, projeto:{ pt:"Nome do projeto", en:"Project name" },
        resumo:{ pt:"Resumo do projeto em até quatro linhas, com o que ele faz e onde está.", en:"Project summary in up to four lines: what it does and where it is." },
        fonte:{ pt:"Fonte · data", en:"Source · date" }, setor:{ pt:"Setor", en:"Sector" }, colProjeto:{ pt:"Projeto", en:"Project" }, colEstagio:{ pt:"Estágio", en:"Stage" },
        indicador:{ pt:"Rótulo do indicador", en:"Indicator label" },
      },
      lista: [
        { id:"Button", nome:{ pt:"Botão", en:"Button" }, desc:{ pt:"Três tipos: primary para a ação principal, accent para um destaque pontual e secondary para ações de apoio.", en:"Three types: primary for the main action, accent for an occasional highlight and secondary for supporting actions." },
          regra:{ pt:"Altura fixa de 48 pixels.", en:"Fixed height of 48 pixels." } },
        { id:"Chip/Stage", nome:{ pt:"Chip de estágio", en:"Stage chip" }, desc:{ pt:"Mostra em que estágio do pipeline o projeto está. O verde escurece conforme o projeto avança.", en:"Shows which pipeline stage a project is in. The green darkens as the project moves forward." },
          regra:{ pt:"Recusado é cinza, nunca vermelho: a porta pode reabrir.", en:"Declined is gray, never red: the door may reopen." } },
        { id:"Chip/Status", nome:{ pt:"Chip de estado", en:"Status chip" }, desc:{ pt:"Informa o estado de um trabalho ou documento. É o selo usado em cada seção desta Central.", en:"Reports the state of a piece of work or document. It is the badge used in each section of this site." },
          regra:{ pt:"Fundo, borda e texto do mesmo estado andam sempre juntos.", en:"Background, border and text of the same state always go together." } },
        { id:"Tag", nome:{ pt:"Tag", en:"Tag" }, desc:{ pt:"Rótulo de categoria. É retangular e não tem ponto, para não ser lida como estado.", en:"Category label. It is rectangular and has no dot, so it is not read as a state." },
          regra:{ pt:"Altura fixa de 24 pixels, menor que a dos chips.", en:"Fixed height of 24 pixels, shorter than the chips." } },
        { id:"ProjectCard", nome:{ pt:"Card de projeto", en:"Project card" }, desc:{ pt:"Reúne categoria, nome, resumo, fonte e estágio de um projeto. Usa a Tag e o Chip de estágio prontos.", en:"Brings together a project's category, name, summary, source and stage. It reuses the Tag and the Stage chip." },
          regra:{ pt:"A altura cresce com o texto. Toda informação leva fonte e data.", en:"Height grows with the text. All information carries a source and date." } },
        { id:"TableRow", nome:{ pt:"Linha de tabela", en:"Table row" }, desc:{ pt:"Três tipos de linha: cabeçalho, texto e texto com estágio. A tabela se monta empilhando linhas.", en:"Three row types: header, text and text with stage. A table is built by stacking rows." },
          regra:{ pt:"Altura fixa de 48 pixels e borda só embaixo.", en:"Fixed height of 48 pixels, with a bottom border only." } },
        { id:"StatTile", nome:{ pt:"Número em destaque", en:"Stat tile" }, desc:{ pt:"Para quando o dado é um número só. Tem versão neutra e versão de destaque.", en:"For when the data is a single number. It has a neutral version and a highlight version." },
          regra:{ pt:"No máximo um destaque amarelo por gráfico.", en:"At most one yellow highlight per chart." } },
        { id:"BarRow", nome:{ pt:"Barra de estágio", en:"Stage bar" }, desc:{ pt:"Compara o volume entre estágios do pipeline. O comprimento da barra é o dado; aqui, todas têm o mesmo tamanho porque são exemplo.", en:"Compares volume across pipeline stages. The bar length is the data; here they are all the same size because they are examples." },
          regra:{ pt:"Uma só cor, do claro ao escuro. Nunca uma cor por estágio.", en:"One hue, from light to dark. Never one color per stage." } },
      ],
      variantes: { pt:"variantes", en:"variants" }, variante: { pt:"variante", en:"variant" },
      qtd: { "Button":9, "Chip/Stage":5, "Chip/Status":3, "Tag":1, "ProjectCard":2, "TableRow":3, "StatTile":2, "BarRow":5 },
    },

    acessibilidade: {
      titulo: { pt:"Acessibilidade", en:"Accessibility" },
      texto: { pt:"Contraste entre texto e fundo, medido pela norma WCAG. O nível AA pede 4,5:1 para texto comum e 3:1 para texto grande.", en:"Contrast between text and background, measured against WCAG. Level AA requires 4.5:1 for regular text and 3:1 for large text." },
      colunas: [{ pt:"Amostra", en:"Sample" }, { pt:"Texto", en:"Text" }, { pt:"Fundo", en:"Background" }, { pt:"Contraste", en:"Contrast" }, { pt:"Resultado", en:"Result" }],
      ok: { pt:"Atende AA", en:"Meets AA" }, grande: { pt:"Só texto grande", en:"Large text only" }, nao: { pt:"Abaixo de AA", en:"Below AA" },
    },
  },
};
