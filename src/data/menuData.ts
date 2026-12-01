export type MenuCategoryId =
  | 'leitao'
  | 'entradas'
  | 'outros'
  | 'sobremesas'
  | 'vinhos'
  | 'cervejas'
  | 'cafetaria';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  highlightNote?: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: string;
  imageSrc: string;
  fallbackSrc: string;
  imageAlt: string;
  isPreOrder?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  fallbackSrc: string;
  imageAlt: string;
}

const withBase = (assetPath: string) => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${assetPath.replace(/^\/+/, '')}`;
};

/**
 * Dados centrais do restaurante PZ Rest — Pérola do Zango.
 * Atualize contactos, horários ou coordenadas apenas neste ficheiro.
 */
export const RESTAURANT_INFO = {
  brandName: 'PZ Rest',
  fullName: 'PZ Rest — Pérola do Zango',
  tagline: 'Leitão à Bairrada em Forno a Lenha',
  address: 'Zango 2, próximo ao BPC',
  cityCountry: 'Luanda, Angola',
  coordinates: '-9.023454, 13.406355',
  latitude: -9.023454,
  longitude: 13.406355,
  phoneDisplay: '+244 937 455 920',
  phoneHref: 'tel:+244937455920',
  whatsappDigits: '244937455920',
  whatsappBaseUrl: 'https://wa.me/244937455920',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-9.023454,13.406355',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=-9.023454,13.406355&z=16&output=embed',
  openingHours: 'Terça a Domingo: 11h30 – 22h30',
  logoSrc: withBase('assets/aistudio/PZ_lg_01_8b71fbc9.png'),
};

const PHOTO_ASSETS = {
  heroLeitao: withBase('src/assets/images/hero_leitao_bairrada_1796154437084.jpg'),
  fornoLenha: withBase('src/assets/images/forno_tradicional_lenha_1796154437500.jpg'),
  leitaoBairrada: withBase('src/assets/images/travessa_leitao_bairrada_1796154438148.jpg'),
  entradasPetiscos: withBase('src/assets/images/entradas_petiscos_portugueses_1796154438582.jpg'),
  pratosTradicionais: withBase('images/placeholders/pratos-tradicionais.svg'),
  sobremesas: withBase('images/placeholders/sobremesas.svg'),
  vinhosBebidas: withBase('src/assets/images/espumantes_vinhos_bairrada_1796154439749.jpg'),
  salaCasa: withBase('src/assets/images/sala_restaurante_pz_1796154440504.jpg'),
};

/**
 * Slots de fotografia principais.
 * Imagens locais empacotadas no projeto com fallback automático em `public/images/placeholders/`.
 */
export const MEDIA_SLOTS = {
  hero: {
    imageSrc: PHOTO_ASSETS.heroLeitao,
    fallbackSrc: withBase('images/placeholders/hero-leitao.svg'),
    imageAlt:
      'Leitão à Bairrada assado em forno a lenha servido com batata frita às rodelas, salada mista e laranja',
  },
  woodOven: {
    imageSrc: PHOTO_ASSETS.fornoLenha,
    fallbackSrc: withBase('images/placeholders/forno-lenha.svg'),
    imageAlt: 'Forno tradicional português em tijolo aquecido a lenha com brasas vivas',
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'leitao',
    label: 'Leitão à Bairrada',
    shortLabel: 'Leitão',
    description:
      'A nossa especialidade assada lentamente em forno a lenha até atingir pele dourada e estaladiça.',
    highlightNote:
      'Servido com batata frita caseira às rodelas, salada mista fresca e rodelas de laranja.',
  },
  {
    id: 'entradas',
    label: 'Entradas & Petiscos',
    shortLabel: 'Entradas',
    description:
      'Petiscos tradicionais portugueses preparados na hora para abrir o apetite à mesa.',
  },
  {
    id: 'outros',
    label: 'Outros Pratos Tradicionais',
    shortLabel: 'Outros Pratos',
    description:
      'Grelhados na brasa, assados de forno e sugestões diárias da cozinha portuguesa.',
  },
  {
    id: 'sobremesas',
    label: 'Sobremesas',
    shortLabel: 'Sobremesas',
    description:
      'Doçaria caseira tradicional e fruta fresca da época para fechar a refeição.',
  },
  {
    id: 'vinhos',
    label: 'Espumantes & Vinhos',
    shortLabel: 'Vinhos',
    description:
      'Espumantes frescos e vinhos portugueses selecionados para harmonizar com o leitão.',
  },
  {
    id: 'cervejas',
    label: 'Cervejas & Sangrias',
    shortLabel: 'Cervejas',
    description:
      'Cervejas servidas bem geladas e sangria da casa preparada com fruta fresca.',
  },
  {
    id: 'cafetaria',
    label: 'Águas, Sumos & Cafetaria',
    shortLabel: 'Cafetaria',
    description:
      'Águas minerais, refrigerantes, sumos naturais da casa e café expresso tirado na hora.',
  },
];

/**
 * Lista centralizada da Ementa e Carta de Bebidas.
 * Preços em Kwanzas (Kz) e fotografias 4:3 facilmente substituíveis.
 */
export const MENU_ITEMS: MenuItem[] = [
  // Leitão à Bairrada em Forno a Lenha
  {
    id: 'leitao-individual',
    category: 'leitao',
    name: 'Dose Individual',
    description:
      'Porção individual de leitão à Bairrada com pele estaladiça, batata frita às rodelas, salada mista e laranja.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.leitaoBairrada,
    fallbackSrc: withBase('images/placeholders/leitao-bairrada.svg'),
    imageAlt: 'Dose Individual de Leitão à Bairrada com batata frita e laranja',
  },
  {
    id: 'leitao-meia-dose',
    category: 'leitao',
    name: 'Meia Dose (2 Pessoas)',
    description:
      'Porção generosa para partilhar entre duas pessoas, servida com todos os acompanhamentos tradicionais.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.heroLeitao,
    fallbackSrc: withBase('images/placeholders/leitao-bairrada.svg'),
    imageAlt: 'Meia Dose de Leitão à Bairrada para duas pessoas',
  },
  {
    id: 'leitao-familia',
    category: 'leitao',
    name: 'Dose para Família (4 Pessoas)',
    description:
      'Travessa familiar de leitão assado em forno a lenha para grupos, com batata frita caseira, salada e laranja.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.leitaoBairrada,
    fallbackSrc: withBase('images/placeholders/leitao-bairrada.svg'),
    imageAlt: 'Dose para Família de Leitão à Bairrada para quatro pessoas',
  },
  {
    id: 'leitao-inteiro',
    category: 'leitao',
    name: 'Leitão Inteiro (Sob Encomenda)',
    description:
      'Leitão inteiro assado lentamente em forno a lenha sob encomenda prévia via WhatsApp +244 937 455 920.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.fornoLenha,
    fallbackSrc: withBase('images/placeholders/forno-lenha.svg'),
    imageAlt: 'Leitão inteiro assado em forno a lenha sob encomenda',
    isPreOrder: true,
  },

  // Entradas & Petiscos
  {
    id: 'entrada-pao',
    category: 'entradas',
    name: 'Pão Caseiro Quente',
    description:
      'Pão tradicional acabado de sair quente, servido com manteiga temperada da casa.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.entradasPetiscos,
    fallbackSrc: withBase('images/placeholders/entradas-petiscos.svg'),
    imageAlt: 'Pão caseiro quente tradicional',
  },
  {
    id: 'entrada-azeitonas',
    category: 'entradas',
    name: 'Azeitonas Temperadas da Casa',
    description:
      'Azeitonas selecionadas marinadas com azeite virgem, alho esmagado e ervas aromáticas.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.entradasPetiscos,
    fallbackSrc: withBase('images/placeholders/entradas-petiscos.svg'),
    imageAlt: 'Azeitonas temperadas da casa',
  },
  {
    id: 'entrada-chourico',
    category: 'entradas',
    name: 'Chouriço Tradicional Assado',
    description:
      'Chouriço português assado na hora, fatiado e acompanhado de pão rústico.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.entradasPetiscos,
    fallbackSrc: withBase('images/placeholders/entradas-petiscos.svg'),
    imageAlt: 'Chouriço tradicional assado',
  },
  {
    id: 'entrada-rissois',
    category: 'entradas',
    name: 'Rissóis de Leitão ou Marisco',
    description:
      'Salgados artesanais de massa leve e recheio cremoso de leitão desfiado ou marisco.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.entradasPetiscos,
    fallbackSrc: withBase('images/placeholders/entradas-petiscos.svg'),
    imageAlt: 'Rissóis de leitão ou marisco estaladiços',
  },
  {
    id: 'entrada-croquetes',
    category: 'entradas',
    name: 'Croquetes de Carne',
    description:
      'Croquetes dourados por fora e macios por dentro, preparados com carne estufada.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.entradasPetiscos,
    fallbackSrc: withBase('images/placeholders/entradas-petiscos.svg'),
    imageAlt: 'Croquetes de carne tradicionais',
  },

  // Outros Pratos Tradicionais
  {
    id: 'outros-frango',
    category: 'outros',
    name: 'Frango Assado no Forno / Brasa',
    description:
      'Frango temperado com alho, limão e ervas, assado no forno ou na brasa com guarnição à escolha.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.pratosTradicionais,
    fallbackSrc: withBase('images/placeholders/pratos-tradicionais.svg'),
    imageAlt: 'Frango assado no forno ou na brasa',
  },
  {
    id: 'outros-costelinha',
    category: 'outros',
    name: 'Costelinha / Entremeada Grelhada',
    description:
      'Corte suculento grelhado na brasa viva, servido com batata caseira e salada fresca.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.pratosTradicionais,
    fallbackSrc: withBase('images/placeholders/pratos-tradicionais.svg'),
    imageAlt: 'Costelinha ou entremeada grelhada na brasa',
  },
  {
    id: 'outros-prato-dia',
    category: 'outros',
    name: 'Prato do Dia',
    description:
      'Sugestão rotativa diária inspirada na cozinha tradicional portuguesa e nos sabores da casa.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.pratosTradicionais,
    fallbackSrc: withBase('images/placeholders/pratos-tradicionais.svg'),
    imageAlt: 'Prato do Dia da cozinha tradicional',
  },

  // Sobremesas
  {
    id: 'sobremesa-pudim',
    category: 'sobremesas',
    name: 'Pudim de Ovos Caseiro',
    description:
      'Receita tradicional portuguesa de textura sedosa com calda de caramelo escuro.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.sobremesas,
    fallbackSrc: withBase('images/placeholders/sobremesas.svg'),
    imageAlt: 'Pudim de ovos caseiro com caramelo',
  },
  {
    id: 'sobremesa-mousse',
    category: 'sobremesas',
    name: 'Mousse de Chocolate',
    description:
      'Mousse arejada e rica em cacau, preparada diariamente na nossa cozinha.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.sobremesas,
    fallbackSrc: withBase('images/placeholders/sobremesas.svg'),
    imageAlt: 'Mousse de chocolate caseira',
  },
  {
    id: 'sobremesa-fruta',
    category: 'sobremesas',
    name: 'Salada de Fruta Fresca',
    description:
      'Seleção refrescante de fruta tropical e da época cortada no dia.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.sobremesas,
    fallbackSrc: withBase('images/placeholders/sobremesas.svg'),
    imageAlt: 'Salada de fruta fresca da época',
  },

  // Espumantes & Vinhos
  {
    id: 'vinho-espumante-garrafa',
    category: 'vinhos',
    name: 'Espumante Bruto / Meio-Seco (Garrafa)',
    description:
      'A harmonização clássica da Bairrada para equilibrar a crocância e o sabor do leitão assado.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Garrafa de Espumante Bruto ou Meio-Seco',
  },
  {
    id: 'vinho-espumante-copo',
    category: 'vinhos',
    name: 'Espumante a Copo',
    description:
      'Taça individual de espumante servida bem fresca à temperatura ideal.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Espumante servido a copo',
  },
  {
    id: 'vinho-tinto',
    category: 'vinhos',
    name: 'Vinho Tinto Português (Garrafa / Copo)',
    description:
      'Seleção de tintos portugueses encorpados e elegantes para acompanhar assados e grelhados.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Vinho Tinto Português servido em garrafa ou copo',
  },
  {
    id: 'vinho-branco',
    category: 'vinhos',
    name: 'Vinho Branco Português (Garrafa / Copo)',
    description:
      'Branco fresco e aromático com acidez equilibrada para entradas, mariscos e pratos leves.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Vinho Branco Português servido fresco',
  },
  {
    id: 'vinho-rose',
    category: 'vinhos',
    name: 'Vinho Rosé (Garrafa / Copo)',
    description:
      'Rosé leve e frutado, servido bem fresco para refeições descontraídas.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Vinho Rosé servido bem fresco',
  },

  // Cervejas & Sangrias
  {
    id: 'cerveja-nacional',
    category: 'cervejas',
    name: 'Cerveja Nacional (Garrafa / Lata)',
    description: 'Servida bem gelada em garrafa ou lata.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Cerveja nacional bem gelada',
  },
  {
    id: 'cerveja-importada',
    category: 'cervejas',
    name: 'Cerveja Importada (Garrafa)',
    description: 'Seleção variada de cervejas portuguesas e internacionais.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Cerveja importada em garrafa',
  },
  {
    id: 'sangria-casa',
    category: 'cervejas',
    name: 'Sangria da Casa (Jarro / Copo)',
    description:
      'Sangria aromática preparada na hora com fruta fresca, especiarias e bastante gelo.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Sangria da Casa servida em jarro ou copo',
  },

  // Águas, Sumos & Cafetaria
  {
    id: 'bebida-agua',
    category: 'cafetaria',
    name: 'Água Mineral (Sem Gás / Com Gás)',
    description: 'Garrafa individual ou familiar, natural ou fresca.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Água mineral com ou sem gás',
  },
  {
    id: 'bebida-refrigerantes',
    category: 'cafetaria',
    name: 'Refrigerantes (Latas / Garrafas)',
    description: 'Variedades clássicas servidas frescas com gelo e limão.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Refrigerantes frescos',
  },
  {
    id: 'bebida-sumos',
    category: 'cafetaria',
    name: 'Sumos Naturais da Casa',
    description:
      'Sumos espremidos ou preparados no dia com fruta fresca local.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Sumos naturais da casa',
  },
  {
    id: 'bebida-cafe',
    category: 'cafetaria',
    name: 'Café Expresso / Bica',
    description: 'Café aromático servido curto, normal ou cheio.',
    price: '00.000 Kz',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Café expresso ou bica tradicional',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-leitao',
    title: 'Leitão à Bairrada',
    caption: 'Leitão assado no forno a lenha com batata às rodelas e laranja',
    imageSrc: PHOTO_ASSETS.leitaoBairrada,
    fallbackSrc: withBase('images/placeholders/leitao-bairrada.svg'),
    imageAlt: 'Travessa de Leitão à Bairrada com batata às rodelas e laranja',
  },
  {
    id: 'gal-forno',
    title: 'Forno a Lenha',
    caption: 'Forno tradicional de tijolo aquecido a lenha selecionada',
    imageSrc: PHOTO_ASSETS.fornoLenha,
    fallbackSrc: withBase('images/placeholders/forno-lenha.svg'),
    imageAlt: 'Forno tradicional português em tijolo com brasas',
  },
  {
    id: 'gal-sala',
    title: 'A Nossa Sala',
    caption: 'Espaço acolhedor no Zango 2, próximo ao BPC',
    imageSrc: PHOTO_ASSETS.salaCasa,
    fallbackSrc: withBase('images/placeholders/sala-casa.svg'),
    imageAlt: 'Sala de refeições do PZ Rest no Zango 2',
  },
  {
    id: 'gal-entradas',
    title: 'Entradas & Petiscos',
    caption: 'Pão caseiro quente, azeitonas temperadas e chouriço assado',
    imageSrc: PHOTO_ASSETS.entradasPetiscos,
    fallbackSrc: withBase('images/placeholders/entradas-petiscos.svg'),
    imageAlt: 'Entradas tradicionais portuguesas',
  },
  {
    id: 'gal-vinhos',
    title: 'Espumantes & Vinhos',
    caption: 'Carta de espumantes frescos e vinhos portugueses',
    imageSrc: PHOTO_ASSETS.vinhosBebidas,
    fallbackSrc: withBase('images/placeholders/vinhos-bebidas.svg'),
    imageAlt: 'Espumante e vinho português da casa',
  },
  {
    id: 'gal-mesa',
    title: 'À Mesa da Casa',
    caption: 'Travessas servidas quentes com batata às rodelas, salada mista e laranja',
    imageSrc: PHOTO_ASSETS.heroLeitao,
    fallbackSrc: withBase('images/placeholders/hero-leitao.svg'),
    imageAlt: 'Travessa de Leitão à Bairrada servida à mesa com vinho tinto e forno a lenha ao fundo',
  },
];
