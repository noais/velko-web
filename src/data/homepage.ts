import { velkoOperator } from './velkoOperator';

export type Locale = 'pt' | 'es' | 'en';

export const appLinks = {
  ios: 'https://apps.apple.com/app/id6829442646',
  android: 'https://play.google.com/store/apps/details?id=dev.velko.android',
  supportEmail: velkoOperator.email,
} as const;

type SectionIntro = {
  eyebrow: string;
  title: string;
  description: string;
};

export type HomepageContent = {
  lang: 'pt-PT' | 'es' | 'en';
  meta: { title: string; description: string };
  nav: {
    sports: string;
    howItWorks: string;
    owners: string;
    faq: string;
    download: string;
    menu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    title: [string, string];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    imageAlt: string;
    scrollLabel: string;
  };
  sports: SectionIntro & {
    items: Array<{
      id: 'surf' | 'kite' | 'wing' | 'sup';
      title: string;
      description: string;
      alt: string;
    }>;
  };
  howItWorks: SectionIntro & {
    steps: Array<{ number: string; title: string; description: string }>;
  };
  trust: SectionIntro & {
    items: Array<{ title: string; description: string }>;
  };
  owners: SectionIntro & {
    benefits: string[];
    cta: string;
    ctaHref: string;
    note: string;
    imageAlt: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ question: string; answer: string }>;
  };
  download: SectionIntro & {
    iosLabel: string;
    androidLabel: string;
    qrLabel: string;
    qrAlt: string;
    appPreviewAlt: string;
  };
  footer: {
    tagline: string;
    privacy: string;
    terms: string;
    support: string;
    deleteAccount: string;
    accessibility: string;
    copyright: string;
  };
};

const partnerEmail = (subject: string) =>
  `mailto:${appLinks.supportEmail}?subject=${encodeURIComponent(subject)}`;

export const homepage: Record<Locale, HomepageContent> = {
  pt: {
    lang: 'pt-PT',
    meta: {
      title: 'Velko — Aluguer de surf, kite, wing foil e SUP',
      description:
        'Aluga equipamento de surf, kite, wing foil e SUP a riders, escolas e lojas em Portugal e Espanha. Encontra o teu equipamento ou anuncia o que não estás a usar.',
    },
    nav: {
      sports: 'O teu desporto',
      howItWorks: 'Como funciona',
      owners: 'Tens equipamento?',
      faq: 'Dúvidas',
      download: 'Obter a app',
      menu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      languageLabel: 'Mudar para inglês',
    },
    hero: {
      eyebrow: 'ALUGUER DE EQUIPAMENTO · PORTUGAL E ESPANHA',
      title: ['Menos bagagem.', 'Mais mar.'],
      description:
        'Aluga equipamento de surf, kite, wing foil e SUP a riders, escolas e lojas. Escolhe as datas e envia o teu pedido na app.',
      primaryCta: 'Encontra o teu equipamento',
      secondaryCta: 'Tenho equipamento para alugar',
      note: 'O teu próximo spot começa aqui.',
      imageAlt: 'Um dia junto ao mar, com equipamento pronto para a próxima sessão.',
      scrollLabel: 'Descobrir a Velko',
    },
    sports: {
      eyebrow: 'ESCOLHE O TEU ELEMENTO',
      title: 'O mar tem mais do que uma forma de te chamar.',
      description: 'Quatro desportos. A mesma vontade de estar lá fora.',
      items: [
        {
          id: 'surf',
          title: 'Surf',
          description: 'Pranchas para os teus dias de mar.',
          alt: 'Pranchas de surf junto à praia.',
        },
        {
          id: 'kite',
          title: 'Kitesurf',
          description: 'Kites e pranchas para seguir o vento.',
          alt: 'Kitesurf numa praia com vento.',
        },
        {
          id: 'wing',
          title: 'Wing foil',
          description: 'Wings, pranchas e foils. Outra perspetiva.',
          alt: 'Equipamento de wing foil junto à água.',
        },
        {
          id: 'sup',
          title: 'SUP',
          description: 'Uma prancha. Outro ritmo.',
          alt: 'Uma prancha de stand up paddle numa praia de seixos.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'DO PLANO À ÁGUA',
      title: 'Mais perto da próxima sessão.',
      description: 'O equipamento e a conversa encontram-se na app.',
      steps: [
        {
          number: '01',
          title: 'Encontra o teu equipamento',
          description: 'Explora o mapa na app e filtra pelo desporto e pelas datas que tens em mente.',
        },
        {
          number: '02',
          title: 'Envia o teu pedido',
          description: 'Vê os detalhes, o preço e as condições. Escolhe as datas e pede a aceitação do proprietário.',
        },
        {
          number: '03',
          title: 'Combina o levantamento',
          description: 'Depois da aceitação, segue os passos na app, fala com o proprietário e regista o estado do equipamento.',
        },
      ],
    },
    trust: {
      eyebrow: 'CLAREZA PARA OS DOIS LADOS',
      title: 'Menos dúvidas. Mais vontade de ir.',
      description: 'As informações de que precisas, antes de te comprometeres.',
      items: [
        {
          title: 'O preço à vista',
          description: 'Vê o total do aluguer e as condições na app. Se existir caução, é apresentada à parte.',
        },
        {
          title: 'Conversa direta',
          description: 'Tira dúvidas e combina o levantamento com o proprietário nas mensagens da app.',
        },
        {
          title: 'Um registo partilhado',
          description: 'Regista o estado do equipamento com fotografias no levantamento e na devolução.',
        },
      ],
    },
    owners: {
      eyebrow: 'PARA QUEM TEM EQUIPAMENTO',
      title: 'O teu equipamento tem mais mar para viver.',
      description:
        'A prancha parada. O kite à espera de vento. Dá-lhes outra sessão e ganha com o equipamento que não estás a usar.',
      benefits: [
        'Define os teus preços e a tua disponibilidade.',
        'Revê cada pedido antes de o aceitar.',
        'Anuncia como rider, escola ou loja.',
      ],
      cta: 'Quero anunciar equipamento',
      ctaHref: partnerEmail('Velko — quero anunciar equipamento'),
      note: 'Fala connosco para começares.',
      imageAlt: 'Equipamento de desportos de água à espera de uma nova sessão.',
    },
    faq: {
      eyebrow: 'ANTES DE IRES',
      title: 'Perguntas que vale a pena fazer.',
      items: [
        {
          question: 'Como faço um aluguer?',
          answer:
            'Na app, escolhe o equipamento e as datas e envia um pedido ao proprietário. O proprietário tem de o aceitar. A app indica-te os passos seguintes e os prazos para concluíres a reserva.',
        },
        {
          question: 'Que preço vou pagar?',
          answer:
            'A app mostra o preço total do aluguer e as respetivas condições antes de confirmares. Uma eventual caução aparece separadamente. Consulta os detalhes de cada anúncio e os Termos de Serviço.',
        },
        {
          question: 'Como funciona a caução?',
          answer:
            'O anúncio indica se existe caução, o valor e as condições de prestação e devolução. Revê esses detalhes e os Termos de Serviço antes de confirmares a reserva.',
        },
        {
          question: 'Posso anunciar o meu equipamento?',
          answer:
            'Sim. A Velko recebe anúncios de riders, escolas e lojas. Tens de ser proprietário do equipamento ou estar autorizado a alugá-lo, e mantê-lo em boas condições. Tu defines os preços e a disponibilidade.',
        },
        {
          question: 'Onde posso encontrar equipamento?',
          answer:
            'A Velko começa pelos desportos de água em Portugal e Espanha. Consulta o mapa na app para veres os anúncios, as zonas de levantamento e a disponibilidade para as tuas datas.',
        },
      ],
    },
    download: {
      eyebrow: 'LEVA A VELKO CONTIGO',
      title: 'A próxima sessão começa na app.',
      description: 'Explora equipamento, envia pedidos e combina tudo com o proprietário. O mar fica para ti.',
      iosLabel: 'Descarregar na App Store',
      androidLabel: 'Obter no Google Play',
      qrLabel: 'Aponta a câmara e leva-nos contigo.',
      qrAlt: 'Código QR para abrir a página de download da Velko.',
      appPreviewAlt: 'A app Velko mostra equipamento de desportos de água e os detalhes de um anúncio.',
    },
    footer: {
      tagline: 'Aluga equipamento. Vive mais.',
      privacy: 'Privacidade',
      terms: 'Termos',
      support: 'Apoio',
      deleteAccount: 'Eliminar conta',
      accessibility: 'Acessibilidade',
      copyright: 'Velko. Feito para estar lá fora.',
    },
  },
  es: {
    lang: 'es',
    meta: {
      title: 'Velko — Alquiler de surf, kite, wing foil y SUP',
      description:
        'Alquila material de surf, kite, wing foil y SUP a riders, escuelas y tiendas en España y Portugal. Encuentra tu material o anuncia el que no usas.',
    },
    nav: {
      sports: 'Tu deporte',
      howItWorks: 'Cómo funciona',
      owners: '¿Tienes material?',
      faq: 'Dudas',
      download: 'Descargar la app',
      menu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageLabel: 'Cambiar de idioma',
    },
    hero: {
      eyebrow: 'ALQUILER DE MATERIAL · ESPAÑA Y PORTUGAL',
      title: ['Menos equipaje.', 'Más mar.'],
      description:
        'Alquila material de surf, kite, wing foil y SUP a riders, escuelas y tiendas. Elige las fechas y envía tu solicitud en la app.',
      primaryCta: 'Encuentra tu material',
      secondaryCta: 'Tengo material para alquilar',
      note: 'Tu próximo spot empieza aquí.',
      imageAlt: 'Un día junto al mar, con el material listo para la próxima sesión.',
      scrollLabel: 'Descubrir Velko',
    },
    sports: {
      eyebrow: 'ELIGE TU ELEMENTO',
      title: 'El mar tiene más de una forma de llamarte.',
      description: 'Cuatro deportes. Las mismas ganas de estar ahí fuera.',
      items: [
        { id: 'surf', title: 'Surf', description: 'Tablas para tus días de mar.', alt: 'Tablas de surf junto a la playa.' },
        { id: 'kite', title: 'Kitesurf', description: 'Cometas y tablas para seguir el viento.', alt: 'Kitesurf en una playa con viento.' },
        { id: 'wing', title: 'Wing foil', description: 'Wings, tablas y foils. Otra perspectiva.', alt: 'Material de wing foil junto al agua.' },
        { id: 'sup', title: 'SUP', description: 'Una tabla. Otro ritmo.', alt: 'Una tabla de paddle surf en una playa de cantos rodados.' },
      ],
    },
    howItWorks: {
      eyebrow: 'DEL PLAN AL AGUA',
      title: 'Más cerca de la próxima sesión.',
      description: 'El material y la conversación se encuentran en la app.',
      steps: [
        { number: '01', title: 'Encuentra tu material', description: 'Explora el mapa en la app y filtra por deporte y por las fechas que tienes en mente.' },
        { number: '02', title: 'Envía tu solicitud', description: 'Mira los detalles, el precio y las condiciones. Elige las fechas y pide al propietario que acepte.' },
        { number: '03', title: 'Acuerda la recogida', description: 'Cuando acepte, sigue los pasos en la app, habla con el propietario y registra el estado del material.' },
      ],
    },
    trust: {
      eyebrow: 'CLARIDAD PARA LOS DOS',
      title: 'Menos dudas. Más ganas de ir.',
      description: 'La información que necesitas, antes de comprometerte.',
      items: [
        { title: 'El precio a la vista', description: 'Consulta el total del alquiler y las condiciones en la app. Si hay fianza, se muestra aparte.' },
        { title: 'Conversación directa', description: 'Resuelve dudas y acuerda la recogida con el propietario en los mensajes de la app.' },
        { title: 'Un registro compartido', description: 'Registra el estado del material con fotos en la recogida y en la devolución.' },
      ],
    },
    owners: {
      eyebrow: 'PARA QUIEN TIENE MATERIAL',
      title: 'A tu material le queda mucho mar.',
      description:
        'La tabla parada. La cometa esperando viento. Dales otra sesión y gana con el material que no usas.',
      benefits: [
        'Define tus precios y tu disponibilidad.',
        'Revisa cada solicitud antes de aceptarla.',
        'Anuncia como rider, escuela o tienda.',
      ],
      cta: 'Quiero anunciar material',
      ctaHref: partnerEmail('Velko — quiero anunciar material'),
      note: 'Habla con nosotros para empezar.',
      imageAlt: 'Material de deportes acuáticos a la espera de una nueva sesión.',
    },
    faq: {
      eyebrow: 'ANTES DE IR',
      title: 'Preguntas que vale la pena hacer.',
      items: [
        {
          question: '¿Cómo alquilo material?',
          answer:
            'En la app, elige el material y las fechas y envía una solicitud al propietario, que tiene que aceptarla. La app te indica los pasos siguientes y los plazos para completar la reserva.',
        },
        {
          question: '¿Qué precio voy a pagar?',
          answer:
            'La app muestra el precio total del alquiler y sus condiciones antes de que confirmes. Si hay fianza, aparece aparte. Consulta los detalles de cada anuncio y los Términos de uso.',
        },
        {
          question: '¿Cómo funciona la fianza?',
          answer:
            'El anuncio indica si hay fianza, el importe y cómo se presta y se devuelve. Revisa esos detalles y los Términos de uso antes de confirmar la reserva.',
        },
        {
          question: '¿Puedo anunciar mi material?',
          answer:
            'Sí. Velko admite anuncios de riders, escuelas y tiendas. Tienes que ser propietario del material o estar autorizado a alquilarlo, y mantenerlo en buen estado. Tú defines los precios y la disponibilidad.',
        },
        {
          question: '¿Dónde puedo encontrar material?',
          answer:
            'Velko empieza por los deportes acuáticos en España y Portugal. Consulta el mapa en la app para ver los anuncios, las zonas de recogida y la disponibilidad para tus fechas.',
        },
      ],
    },
    download: {
      eyebrow: 'LLEVA VELKO CONTIGO',
      title: 'La próxima sesión empieza en la app.',
      description: 'Explora material, envía solicitudes y acuérdalo todo con el propietario. El mar es tuyo.',
      iosLabel: 'Descargar en el App Store',
      androidLabel: 'Disponible en Google Play',
      qrLabel: 'Apunta con la cámara y llévanos contigo.',
      qrAlt: 'Código QR para abrir la página de descarga de Velko.',
      appPreviewAlt: 'La app Velko muestra material de deportes acuáticos y los detalles de un anuncio.',
    },
    footer: {
      tagline: 'Alquila material. Vive más.',
      privacy: 'Privacidad',
      terms: 'Términos',
      support: 'Ayuda',
      deleteAccount: 'Eliminar cuenta',
      accessibility: 'Accesibilidad',
      copyright: 'Velko. Hecho para estar ahí fuera.',
    },
  },
  en: {
    lang: 'en',
    meta: {
      title: 'Velko — Surf, kite, wing foil & SUP gear rental',
      description:
        'Rent surf, kite, wing foil and SUP gear from riders, schools and shops in Portugal and Spain. Find equipment for your next session or list the gear you are not using.',
    },
    nav: {
      sports: 'Your sport',
      howItWorks: 'How it works',
      owners: 'Own some gear?',
      faq: 'Questions',
      download: 'Get the app',
      menu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Switch to Portuguese',
    },
    hero: {
      eyebrow: 'WATER SPORTS GEAR RENTAL · PORTUGAL & SPAIN',
      title: ['Less owning.', 'More riding.'],
      description:
        'Rent surf, kite, wing foil and SUP gear from riders, schools and shops. Pick your dates and send a rental request in the app.',
      primaryCta: 'Find your next ride',
      secondaryCta: 'I have gear to share',
      note: 'Your next spot starts here.',
      imageAlt: 'A day by the ocean, with gear ready for the next session.',
      scrollLabel: 'Discover Velko',
    },
    sports: {
      eyebrow: 'FIND YOUR ELEMENT',
      title: 'The ocean has more than one way to call you.',
      description: 'Four sports. One reason to get out there.',
      items: [
        {
          id: 'surf',
          title: 'Surf',
          description: 'Boards for your days by the sea.',
          alt: 'Surfboards beside the beach.',
        },
        {
          id: 'kite',
          title: 'Kitesurf',
          description: 'Kites and boards. Follow the wind.',
          alt: 'Kitesurfing on a windy beach.',
        },
        {
          id: 'wing',
          title: 'Wing foil',
          description: 'Wings, boards and foils. A new perspective.',
          alt: 'Wing foil equipment beside the water.',
        },
        {
          id: 'sup',
          title: 'SUP',
          description: 'One board. A different pace.',
          alt: 'A stand up paddleboard on a pebble beach.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'FROM PLANS TO WATER',
      title: 'Closer to your next session.',
      description: 'Find the gear. Meet the person behind it. All in the app.',
      steps: [
        {
          number: '01',
          title: 'Find your gear',
          description: 'Explore the map in the app and filter by sport and the dates you have in mind.',
        },
        {
          number: '02',
          title: 'Send a request',
          description: 'Read the details, price and conditions. Choose your dates and ask the owner to accept.',
        },
        {
          number: '03',
          title: 'Arrange your pickup',
          description: 'Once accepted, follow the steps in the app, message the owner and record the condition of the gear.',
        },
      ],
    },
    trust: {
      eyebrow: 'CLEAR FOR BOTH SIDES',
      title: 'Fewer questions. More reasons to go.',
      description: 'The details you need, before you commit.',
      items: [
        {
          title: 'See the price',
          description: 'Review the rental total and conditions in the app. Any deposit is shown separately.',
        },
        {
          title: 'Talk directly',
          description: 'Ask questions and arrange pickup with the owner through in-app messages.',
        },
        {
          title: 'Keep a shared record',
          description: 'Record the condition of the equipment with photos at pickup and return.',
        },
      ],
    },
    owners: {
      eyebrow: 'FOR PEOPLE WITH GEAR',
      title: 'Your gear has more ocean left in it.',
      description:
        'The board in the garage. The kite waiting for wind. Give them another session and earn from the equipment you are not using.',
      benefits: [
        'Set your own prices and availability.',
        'Review every request before accepting.',
        'List as a rider, school or shop.',
      ],
      cta: 'I want to list my gear',
      ctaHref: partnerEmail('Velko — I want to list my gear'),
      note: 'Talk to us to get started.',
      imageAlt: 'Water sports equipment ready for another session.',
    },
    faq: {
      eyebrow: 'BEFORE YOU GO',
      title: 'Good questions to ask.',
      items: [
        {
          question: 'How do I rent equipment?',
          answer:
            'Choose equipment and dates in the app, then send a request to the owner. The owner needs to accept it. The app shows the next steps and deadlines to complete your booking.',
        },
        {
          question: 'What price will I pay?',
          answer:
            'The app shows the rental total and conditions before you confirm. Any deposit is shown separately. Check the listing details and Terms of Service for the full conditions.',
        },
        {
          question: 'How does the deposit work?',
          answer:
            'The listing explains whether a deposit is required, the amount, and how it is collected and returned. Review those details and the Terms of Service before confirming your booking.',
        },
        {
          question: 'Can I list my own gear?',
          answer:
            'Yes. Riders, schools and shops can list on Velko. You must own the equipment or be authorised to rent it out, and keep it in good condition. You set the prices and availability.',
        },
        {
          question: 'Where can I find equipment?',
          answer:
            'Velko is starting with water sports in Portugal and Spain. Explore the map in the app to see listings, pickup areas and availability for your dates.',
        },
      ],
    },
    download: {
      eyebrow: 'TAKE VELKO WITH YOU',
      title: 'Your next session starts in the app.',
      description: 'Explore gear, send requests and arrange the details with the owner. The ocean is yours.',
      iosLabel: 'Download on the App Store',
      androidLabel: 'Get it on Google Play',
      qrLabel: 'Scan it. Take us with you.',
      qrAlt: 'QR code opening the Velko download page.',
      appPreviewAlt: 'The Velko app shows water sports equipment and the details of a listing.',
    },
    footer: {
      tagline: 'Rent gear. Live more.',
      privacy: 'Privacy',
      terms: 'Terms',
      support: 'Support',
      deleteAccount: 'Delete account',
      accessibility: 'Accessibility',
      copyright: 'Velko. Made for getting out there.',
    },
  },
};
