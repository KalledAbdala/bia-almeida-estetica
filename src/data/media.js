const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const galleryPhotos = [
  { src: asset("images/catalogo-maquiagem.jpg"), alt: "Arte de divulgação dos serviços de maquiagem da Bia Almeida", caption: "Serviços de maquiagem", category: "Maquiagem" },
  { src: asset("images/maquiagem-clean.jpg"), alt: "Arte informativa sobre maquiagem clean", caption: "Maquiagem clean", category: "Maquiagem" },
  { src: asset("images/limpeza-de-pele.jpg"), alt: "Arte informativa sobre limpeza de pele", caption: "Limpeza de pele", category: "Estética facial" },
  { src: asset("images/dermaplaning-hidratacao.jpg"), alt: "Arte informativa sobre dermaplaning e hidratação", caption: "Dermaplaning + hidratação", category: "Estética facial" },
  { src: asset("images/maquiagem-social.jpg"), alt: "Arte informativa sobre maquiagem social", caption: "Maquiagem social", category: "Maquiagem" },
  { src: asset("images/hidratacao-led.jpg"), alt: "Arte informativa sobre hidratação facial com LED terapia", caption: "Hidratação facial + LED", category: "Estética facial" },
  { src: asset("images/microagulhamento.jpg"), alt: "Arte informativa sobre microagulhamento", caption: "Microagulhamento", category: "Estética facial" },
  { src: asset("images/tratamento-personalizado.jpg"), alt: "Arte sobre tratamentos personalizados para a pele", caption: "Cuidado personalizado", category: "Estética facial" },
  { src: asset("images/makeup-campanha.jpg"), alt: "Arte de divulgação de serviços de maquiagem para diferentes ocasiões", caption: "Maquiagem para cada ocasião", category: "Maquiagem" },
  { src: asset("images/peeling-coreano.jpg"), alt: "Arte informativa sobre peeling coreano", caption: "Peeling coreano", category: "Estética facial" },
];

export const galleryVideos = [
  { src: asset("videos/video-01-cuidado-com-a-pele.mp4"), title: "Cuidado com a pele", caption: "Uma conversa sobre o cuidado facial." },
  { src: asset("videos/video-02-resultado-de-make.mp4"), title: "Resultado de maquiagem", caption: "Detalhes de uma produção finalizada." },
  { src: asset("videos/video-03-momento-de-maquiagem.mp4"), title: "Momento de maquiagem", caption: "Um registro de maquiagem em andamento." },
  { src: asset("videos/video-04-conheca-a-bia.mp4"), title: "Conheça a Bia", caption: "Bia falando sobre seu trabalho." },
  { src: asset("videos/video-05-bastidores.mp4"), title: "Bastidores", caption: "Um registro em vídeo compartilhado pela Bia." },
  { src: asset("videos/video-06-conversa-sobre-beleza.mp4"), title: "Conversa sobre beleza", caption: "Uma conversa com a Bia sobre beleza e autocuidado." },
];

export const workCarouselItems = [
  {
    src: asset("images/portfolio-maquiagem-01.jpg"),
    alt: "Cliente com maquiagem e cabelo finalizados em tons quentes",
    category: "Produção de maquiagem",
    title: "Beleza em cada detalhe",
    description: "Uma produção completa para realçar a beleza e a personalidade de cada cliente.",
  },
  {
    src: asset("images/portfolio-maquiagem-02.jpg"),
    alt: "Cliente usando maquiagem social e vestido azul-marinho",
    category: "Maquiagem social",
    title: "Elegância para uma ocasião especial",
    description: "Acabamento cuidadoso para acompanhar momentos que merecem ser lembrados.",
  },
  {
    src: asset("images/portfolio-maquiagem-03.jpg"),
    alt: "Bia finalizando a maquiagem de uma noiva",
    category: "Maquiagem para noivas",
    title: "Preparação para o grande dia",
    description: "Um registro dos últimos detalhes da produção de uma noiva.",
  },
  {
    src: asset("images/portfolio-maquiagem-04.jpg"),
    alt: "Detalhe de maquiagem com sombra verde iluminada",
    category: "Maquiagem colorida",
    title: "Um olhar cheio de personalidade",
    description: "Cores e acabamento que deixam a produção ainda mais expressiva.",
  },
  {
    src: asset("images/portfolio-maquiagem-05.jpg"),
    alt: "Retrato de uma cliente com maquiagem e cabelos loiros finalizados",
    category: "Produção de beleza",
    title: "Uma produção para se sentir bem",
    description: "Maquiagem e cabelo em harmonia para valorizar o estilo de cada pessoa.",
  },
];
