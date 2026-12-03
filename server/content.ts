export const sources = [
  {
    id: 1,
    title: "Sağlık Bakanlığı · Bağımlılık nedir?",
    url: "https://alo191.saglik.gov.tr/TR-21183/bagimlilik-nedir.html",
    checkedAt: "2026-12-03",
  },
  {
    id: 2,
    title: "Sağlık Bakanlığı · Tedavi mümkün mü?",
    url: "https://alo191.saglik.gov.tr/TR-50293/bagimlilik-biter-mi-tedavisi-mumkun-mu.html",
    checkedAt: "2026-12-03",
  },
  {
    id: 3,
    title: "Sağlık Bakanlığı · ALO 171",
    url: "https://alo171.saglik.gov.tr/",
    checkedAt: "2026-12-03",
  },
  {
    id: 4,
    title: "Sağlık Bakanlığı · ALO 191",
    url: "https://alo191.saglik.gov.tr/",
    checkedAt: "2026-12-03",
  },
  {
    id: 5,
    title: "YEDAM · İletişim ve merkezler",
    url: "https://www.yedam.org.tr/iletisim",
    checkedAt: "2026-12-03",
  },
  {
    id: 6,
    title: "Sağlık Bakanlığı · Yakınınızla iletişim",
    url: "https://alo191.saglik.gov.tr/TR-50320/yetiskin-bir-bireyle-iletisim-kurarken-nelere-dikkat-etmelisiniz.html",
    checkedAt: "2026-12-03",
  },
];
export const topics = [
  {
    id: 1,
    title: "Tütün bağımlılığı",
    tag: "TÜTÜN",
    icon: "cigarette",
    description:
      "Sigarayı bırakma yolculuğunda profesyonel destek için ALO 171’e ulaşabilirsiniz.",
    sourceId: 3,
  },
  {
    id: 2,
    title: "Alkol ve madde bağımlılığı",
    tag: "ALKOL & MADDE",
    icon: "heart",
    description:
      "Zarar görmeye rağmen kullanımı sürdürmek ve kontrol kaybı, destek aramak için önemli işaretlerdir.",
    sourceId: 1,
  },
  {
    id: 3,
    title: "Kumar bağımlılığı",
    tag: "DAVRANIŞSAL",
    icon: "cards",
    description:
      "Kumarla ilgili güçlükleriniz için YEDAM’dan danışmanlık hakkında bilgi alabilirsiniz.",
    sourceId: 5,
  },
  {
    id: 4,
    title: "Teknoloji ve internet",
    tag: "DİJİTAL YAŞAM",
    icon: "phone",
    description:
      "İnternet kullanımıyla ilgili destek ihtiyacınızda YEDAM’ın danışmanlık hizmetlerini inceleyebilirsiniz.",
    sourceId: 5,
  },
];
export const faqs = [
  {
    id: 1,
    question: "Bağımlılık nedir?",
    answer:
      "Olumsuz sonuçlarına rağmen madde kullanımını sürdürmek ve kullanım üzerindeki kontrolü kaybetmek bağımlılığın temel özelliklerindendir. Değerlendirme için bir sağlık uzmanına başvurun.",
    keywords: "bağımlılık nedir tanım belirtileri belirti",
    sourceId: 1,
  },
  {
    id: 2,
    question: "Bağımlılık tedavi edilebilir mi?",
    answer:
      "Evet, tedavi mümkündür. Süreç yalnızca maddeyi bırakmayı değil, kişinin günlük ve sosyal yaşamını yeniden düzenlemesini de kapsar. Uygun tedavi planı uzman değerlendirmesiyle belirlenir.",
    keywords: "tedavi iyileşme bırakmak kurtulmak",
    sourceId: 2,
  },
  {
    id: 3,
    question: "Sigarayı bırakmak için nereden destek alabilirim?",
    answer:
      "Sağlık Bakanlığının ALO 171 Sigara Bırakma Danışma Hattı ve sigara bırakma poliklinikleri hakkında bilgi alabilirsiniz.",
    keywords: "sigara tütün nikotin 171",
    sourceId: 3,
  },
  {
    id: 4,
    question: "Madde kullanımı konusunda kime başvurabilirim?",
    answer:
      "ALO 191 Uyuşturucu ile Mücadele Danışma ve Destek Hattı, bilgi ve yönlendirme için başvurabileceğiniz bir Sağlık Bakanlığı hizmetidir.",
    keywords: "madde uyuşturucu 191 danışma destek başvuru",
    sourceId: 4,
  },
  {
    id: 5,
    question: "Yakınımla nasıl konuşmalıyım?",
    answer:
      "Suçlayıcı bir dil yerine sakin, açık ve yargılamayan bir iletişim kurun. Duygularınızı ifade edin ve profesyonel destek seçeneklerini birlikte değerlendirmeyi önerin.",
    keywords: "aile yakın arkadaş çocuk iletişim konuş",
    sourceId: 6,
  },
  {
    id: 6,
    question: "YEDAM’a nasıl ulaşabilirim?",
    answer:
      "YEDAM’a 115 üzerinden ulaşabilirsiniz. Güncel merkez adreslerini resmî iletişim sayfasından kontrol edin.",
    keywords: "yedam yeşilay kumar internet teknoloji 115",
    sourceId: 5,
  },
];
export const organizations = [
  {
    id: 1,
    name: "Sağlık Bakanlığı",
    category: "Kamusal sağlık hizmetleri",
    description:
      "ALO 191 ile madde kullanımı konusunda danışma ve yönlendirme; ALO 171 ile sigara bırakma desteği.",
    url: "https://alo191.saglik.gov.tr/",
    phone: "191",
  },
  {
    id: 2,
    name: "Yeşilay & YEDAM",
    category: "Psikososyal danışmanlık",
    description:
      "Tütün, alkol, madde, kumar ve internet kullanımıyla ilgili danışmanlık hakkında bilgi ve merkezlere yönlendirme.",
    url: "https://www.yedam.org.tr/",
    phone: "115",
  },
  {
    id: 3,
    name: "AMATEM / ÇEMATEM",
    category: "Uzman değerlendirmesi ve tedavi",
    description:
      "Alkol ve madde kullanım bozuklukları için uzmanlaşmış tedavi merkezleri. Uygun merkeze başvuru bilgisi için ALO 191’den yönlendirme alın.",
    url: "https://alo191.saglik.gov.tr/",
    phone: "191",
  },
];
export const centers = [
  {
    id: 1,
    name: "Ankara · Çankaya YEDAM",
    city: "Ankara",
    address:
      "Reşit Galip Cad. 100. Yıl Mah. Gölgeli Sok. No:9 Gaziosmanpaşa, Çankaya",
    lat: 39.886,
    lng: 32.873,
    phone: "115",
    sourceId: 5,
  },
  {
    id: 2,
    name: "İstanbul · Ümraniye YEDAM",
    city: "İstanbul",
    address: "Tantavi Mahallesi, Estergon Caddesi, No:28 Ümraniye",
    lat: 41.025,
    lng: 29.103,
    phone: "115",
    sourceId: 5,
  },
  {
    id: 3,
    name: "İzmir · Bornova YEDAM",
    city: "İzmir",
    address: "Erzene, Ord. Prof. Dr. Muhiddin Erel Cd. No:5, Bornova",
    lat: 38.463,
    lng: 27.229,
    phone: "115",
    sourceId: 5,
  },
  {
    id: 4,
    name: "Adana · Seyhan YEDAM",
    city: "Adana",
    address: "Ulucamii Mahallesi 25017 Sokak No:4 Seyhan",
    lat: 36.984,
    lng: 35.327,
    phone: "115",
    sourceId: 5,
  },
];
export const events = [
  {
    id: 1,
    title: "Dijital dengeni yeniden keşfet",
    kind: "Atölye",
    date: "2027-01-16",
    description:
      "Ekran alışkanlıkları ve günlük yaşam dengesi üzerine örnek farkındalık atölyesi.",
    location: "Çevrim içi",
    isDemo: true,
  },
  {
    id: 2,
    title: "Birlikte daha güçlü: aile buluşması",
    kind: "Söyleşi",
    date: "2027-01-23",
    description: "Destekleyici iletişim üzerine örnek aile buluşması.",
    location: "Ankara",
    isDemo: true,
  },
  {
    id: 3,
    title: "Küçük adımlar, yeni başlangıçlar",
    kind: "Duyuru",
    date: "2027-02-01",
    description: "Bağımlılıkla mücadele farkındalık projesi tanıtım duyurusu.",
    location: "Çevrim içi",
    isDemo: true,
  },
];
export const quiz = [
  {
    id: 1,
    question: "Bağımlılık tedavi edilebilir mi?",
    options: [
      "Evet, profesyonel destekle tedavi mümkündür.",
      "Hayır, destek işe yaramaz.",
    ],
    correct: 0,
    explanation: "Tedavi, kişinin sosyal yaşamını yeniden kurmasını da kapsar.",
    sourceId: 2,
  },
  {
    id: 2,
    question: "Sigara bırakma danışma hattı hangisidir?",
    options: ["ALO 191", "ALO 171"],
    correct: 1,
    explanation: "ALO 171 sigara bırakma konusunda danışmanlık sunar.",
    sourceId: 3,
  },
  {
    id: 3,
    question: "Yakınımıza destek olurken hangi yaklaşım uygundur?",
    options: ["Suçlamak ve utandırmak", "Sakin ve yargılamadan konuşmak"],
    correct: 1,
    explanation: "Destekleyici iletişim, yardım aramayı kolaylaştırabilir.",
    sourceId: 6,
  },
];
