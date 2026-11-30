import { Brand, Category, EditorialArticle, Product } from "@/types";

export const CATEGORIES: Category[] = [
  {
    slug: "wanita",
    name: "Sticker Pack",
    description:
      "Siluet modern, busana kerja, dress santai, hingga modest wear pilihan.",
    image: "/orobiishop-category-1.webp",
    subcategories: ["Pakaian", "Sepatu", "Tas", "Aksesoris", "Baju Muslim", "Batik"],
  },
  {
    slug: "pria",
    name: "Pins & Badges",
    description:
      "Kemeja tailored, celana chino, batik kontemporer, dan sneakers harian.",
    image: "/orobiishop-category-2.webp",
    subcategories: ["Pakaian", "Sepatu", "Tas", "Aksesoris", "Batik"],
  },
  {
    slug: "sports",
    name: "Die-Cut Stickers",
    description:
      "Peralatan lari, latihan gym, dan activewear bernapas untuk gerak aktif.",
    image: "/orobiishop-category-3.webp",
    subcategories: ["Activewear", "Sepatu", "Tas", "Aksesoris"],
  },
  {
    slug: "anak",
    name: "Keychains",
    description:
      "Katun lembut, warna ceria, dan sepatu nyaman untuk si kecil.",
    image: "/orobiishop-category-4.webp",
    subcategories: ["Pakaian", "Sepatu", "Tas", "Aksesoris"],
  },
  {
    slug: "luxury",
    name: "Enamel Pins",
    description:
      "Koleksi kurasi premium, material sutra, kulit asli, dan tas desainer.",
    image: "/orobiishop-category-5.webp",
    subcategories: ["Pakaian", "Sepatu", "Tas", "Aksesoris"],
  },
  {
    slug: "beauty",
    name: "Custom Merch",
    description:
      "Skincare tropis, serum harian, lip tint, dan wewangian botani.",
    image: "/orobiishop-category-6.webp",
    subcategories: ["Skincare & Makeup", "Aksesoris"],
  },
];

export const BRANDS: Brand[] = [
  {
    slug: "tenun-raya",
    name: "Tenun Raya",
    tagline: "Batik & Wastra Kontemporer",
    description:
      "Menghadirkan motif batik tulis dan cap pengrajin Solo-Pekalongan dalam siluet siap pakai.",
    logoText: "TENUN RAYA",
    image: "https://picsum.photos/seed/brand-tenun/600/600",
    featured: true,
    origin: "Solo",
  },
  {
    slug: "arunika-modest",
    name: "Arunika Modest",
    tagline: "Anggun, Ringan, dan Santun",
    description:
      "Busana muslimah modern dengan palet earth-tone, gamis flow, dan tunik berbahan tencel.",
    logoText: "ARUNIKA",
    image: "https://picsum.photos/seed/brand-arunika/600/600",
    featured: true,
    origin: "Bandung",
  },
  {
    slug: "karsa-menswear",
    name: "Karsa Menswear",
    tagline: "Smart-Casual Pria Modern",
    description:
      "Kemeja oxford, celana pleated, dan jaket utilitas dengan jahitan presisi.",
    logoText: "KARSA",
    image: "https://picsum.photos/seed/brand-karsa/600/600",
    featured: true,
    origin: "Jakarta",
  },
  {
    slug: "veloce-run",
    name: "Veloce Run",
    tagline: "Performa Tanpa Batas",
    description:
      "Sepatu lari ringan dan apparel olahraga berteknologi cepat kering.",
    logoText: "VELOCE",
    image: "https://picsum.photos/seed/brand-veloce/600/600",
    featured: true,
    origin: "Surabaya",
  },
  {
    slug: "kecilku",
    name: "Kecilku",
    tagline: "Nyaman Bergerak Setiap Hari",
    description:
      "Pakaian anak berbahan 100% katun organik bersertifikat aman untuk kulit sensitif.",
    logoText: "KECILKU",
    image: "https://picsum.photos/seed/brand-kecilku/600/600",
    featured: false,
    origin: "Yogyakarta",
  },
  {
    slug: "atelier-nusa",
    name: "Atelier Nusa",
    tagline: "Keahlian Kulit & Sutra Premium",
    description:
      "Koleksi luxury terbatas dengan kulit nabati dan sentuhan finishing tangan.",
    logoText: "ATELIER NUSA",
    image: "https://picsum.photos/seed/brand-atelier/600/600",
    featured: true,
    origin: "Bali",
  },
  {
    slug: "embun-skin",
    name: "embun.skin",
    tagline: "Ritual Kulit Tropis yang Bersih",
    description:
      "Skincare vegan berbahan ekstrak centella, niacinamide, dan bakuchiol lokal.",
    logoText: "embun.",
    image: "https://picsum.photos/seed/brand-embun/600/600",
    featured: false,
    origin: "Bandung",
  },
  {
    slug: "langkah-co",
    name: "Langkah Co.",
    tagline: "Alas Kaki Harian Berkarakter",
    description:
      "Loafers, mules, hingga sneakers kanvas vulkanisir buatan pengrajin lokal.",
    logoText: "LANGKAH",
    image: "https://picsum.photos/seed/brand-langkah/600/600",
    featured: false,
    origin: "Bandung",
  },
  {
    slug: "saku-co",
    name: "Saku & Co",
    tagline: "Tas Fungsional untuk Kota",
    description:
      "Tote bag kanvas tebal, crossbody, dan dompet minimalis tahan air.",
    logoText: "SAKU&CO",
    image: "https://picsum.photos/seed/brand-saku/600/600",
    featured: false,
    origin: "Jakarta",
  },
  {
    slug: "bumi-linen",
    name: "Bumi Linen",
    tagline: "Busana Berkelanjutan dari Serat Alam",
    description:
      "Menggunakan 100% linen daur ulang dan pewarna alami ramah lingkungan.",
    logoText: "BUMI LINEN",
    image: "https://picsum.photos/seed/brand-bumi/600/600",
    featured: false,
    origin: "Ubud",
  },
  {
    slug: "rimba-active",
    name: "Rimba Active",
    tagline: "Jelajah Kota & Alam Terbuka",
    description:
      "Jaket windbreaker, celana trail, dan ransel hidrasi tangguh.",
    logoText: "RIMBA",
    image: "https://picsum.photos/seed/brand-rimba/600/600",
    featured: false,
    origin: "Malang",
  },
  {
    slug: "chibi-series",
    name: "CHIBI SERIES",
    tagline: "Pin Button Hologram Karakter",
    description:
      "Koleksi pin button chibi dengan desain karakter dan finishing hologram.",
    logoText: "CHIBI SERIES",
    image: "/orobiishop-product-midi-dress-batik-parang-modern.jpg",
    featured: false,
    origin: "Indonesia",
  },
  {
    slug: "pop-idol-series",
    name: "POP & IDOL SERIES",
    tagline: "Pin Button & Badge Pop Culture",
    description:
      "Koleksi pin button bertema pop culture dengan pilihan desain dan diameter.",
    logoText: "POP & IDOL",
    image: "/orobiishop-product-blazer-oversized-oat.jpg",
    featured: false,
    origin: "Indonesia",
  },
  {
    slug: "chibi-sticker-series",
    name: "CHIBI STICKER SERIES",
    tagline: "Stiker Karakter Chibi",
    description:
      "Koleksi stiker karakter chibi dalam beragam bentuk, pose, dan finishing.",
    logoText: "CHIBI STICKER",
    image: "/orobiishop-product-outer-kebaya-kontemporer.jpg",
    featured: false,
    origin: "Indonesia",
  },
  {
    slug: "illustration-series",
    name: "ILLUSTRATION SERIES",
    tagline: "Die-Cut Sticker Ilustrasi Original",
    description:
      "Koleksi stiker die-cut ilustrasi dengan palet warna dan bentuk yang khas.",
    logoText: "ILLUSTRATION",
    image: "/orobiishop-product-jaket-harrington-anti-air.jpg",
    featured: false,
    origin: "Indonesia",
  },
  {
    slug: "orobiishop-originals",
    name: "OROBIISHOP ORIGINALS",
    tagline: "Aksesori Orisinal untuk Tas dan Outfit",
    description:
      "Koleksi aksesori dan merchandise orisinal Orobiishop untuk melengkapi gaya harian.",
    logoText: "OROBIISHOP",
    image: "/orobiishop-product-webbing-pin-ribbon-beads.png",
    featured: false,
    origin: "Indonesia",
  },
];

interface SeedProduct {
  name: string;
  slug?: string;
  brandSlug: string;
  category: Category["slug"];
  subcategory: Product["subcategory"];
  price: number;
  originalPrice?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isEco?: boolean;
  isLimitedEdition?: boolean;
  image?: string;
  colors?: Product["colors"];
  sizes?: string[];
  variantLabel?: string;
  sizeLabel?: string;
  priceUnit?: string;
  sizeGuide?: string[];
  sizeGuideTitle?: string;
  sizeGuideNote?: string;
  description?: string;
  careDetails?: string[];
  rating?: number;
  reviewCount?: number;
  reviews?: Product["reviews"];
  material: string;
  tags: string[];
}

const RAW_PRODUCTS: SeedProduct[] = [
  // WANITA (9 items)
  {
    name: "Blouse Linen Kerah Mandarin",
    brandSlug: "svara-studio",
    category: "wanita",
    subcategory: "Pakaian",
    price: 279000,
    originalPrice: 349000,
    isNew: true,
    isEco: true,
    material: "100% Linen Ramah Lingkungan",
    tags: ["Blouse", "Linen", "Kerja", "Eco Edit"],
  },
  {
    name: "Pin Button Chibi Helm Set — 3 Pcs",
    slug: "gamis-tencel-plisket-senja-2",
    brandSlug: "chibi-series",
    category: "pria",
    subcategory: "Aksesoris",
    price: 45000,
    originalPrice: 54000,
    isNew: true,
    image: "/orobiishop-product-chibi-worker-pin-set.png",
    colors: [{ name: "Set 3 Karakter", hex: "#E5B537" }],
    sizes: ["Set 3 Pcs"],
    variantLabel: "Desain",
    sizeLabel: "Isi Paket",
    priceUnit: "per set",
    sizeGuideTitle: "Informasi Ukuran Pin",
    sizeGuide: [
      "Isi paket: 3 pin button ilustrasi chibi.",
      "Diameter tiap pin tidak dicantumkan pada foto.",
    ],
    sizeGuideNote: "Harga berlaku untuk satu set berisi 3 pin button.",
    description:
      "Satu set berisi tiga pin button ilustrasi chibi dengan helm dan detail garis peringatan kuning-hitam. Cocok untuk menghias tas, pouch, atau koleksi pribadi. Harga tercantum untuk satu set.",
    careDetails: [
      "Lap permukaan pin dengan kain lembut dan kering.",
      "Hindari terkena air dan bahan kimia secara langsung.",
      "Simpan di tempat sejuk dan kering agar ilustrasi tetap terjaga.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    material: "Pin button dengan cetak ilustrasi",
    tags: ["Pin Button", "Chibi Helm", "Set 3 Pcs", "Pins & Badges"],
  },
  {
    name: "Pin Button Hologram Chibi Character",
    slug: "midi-dress-batik-parang-modern-3",
    brandSlug: "chibi-series",
    category: "pria",
    subcategory: "Aksesoris",
    price: 18000,
    isNew: true,
    image: "/orobiishop-product-midi-dress-batik-parang-modern.jpg",
    colors: [
      { name: "Varian A (Pink)", hex: "#E78AAA" },
      { name: "Varian B (Classic)", hex: "#7C7668" },
    ],
    sizes: ["32 mm", "44 mm", "58 mm"],
    variantLabel: "Desain",
    sizeLabel: "Diameter pin",
    priceUnit: "per pcs",
    sizeGuide: [
      "32 mm — pin kecil dengan tampilan yang ringkas.",
      "44 mm — ukuran sedang untuk ilustrasi yang lebih terlihat.",
      "58 mm — ukuran besar agar detail karakter lebih menonjol.",
    ],
    material: "Logam dengan finishing hologram",
    description:
      "Pin button karakter chibi dengan finishing hologram pink. Cocok untuk memberi sentuhan personal pada tas, pouch, atau jaket. Harga tertera untuk satu pcs.",
    careDetails: [
      "Hindari terkena air dan bahan kimia secara langsung.",
      "Lap permukaan pin dengan kain lembut dan kering.",
      "Simpan di tempat sejuk dan kering agar finishing tetap terjaga.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    tags: ["Pin Button", "Chibi", "Hologram", "Pins & Badges"],
  },
  {
    name: "Celana Kulot High-Waist Cream",
    brandSlug: "svara-studio",
    category: "wanita",
    subcategory: "Pakaian",
    price: 299000,
    isBestSeller: true,
    material: "Poly-Rayon Twill",
    tags: ["Kulot", "Celana Kerja", "Minimalis"],
  },
  {
    name: "Pin Button Chibi Music Series — Set 3 Pcs",
    slug: "tunik-bordir-katun-organik-5",
    brandSlug: "pop-idol-series",
    category: "pria",
    subcategory: "Aksesoris",
    price: 45000,
    originalPrice: 54000,
    isNew: true,
    image: "/orobiishop-product-chibi-music-pin-set.png",
    colors: [{ name: "Set 3 Karakter", hex: "#8E94B8" }],
    sizes: ["Set 3 Pcs"],
    variantLabel: "Desain",
    sizeLabel: "Isi Paket",
    priceUnit: "per set",
    sizeGuideTitle: "Informasi Ukuran Pin",
    sizeGuide: [
      "Isi paket: 3 pin button ilustrasi chibi.",
      "Diameter tiap pin tidak dicantumkan pada foto.",
    ],
    sizeGuideNote: "Harga berlaku untuk satu set berisi 3 pin button.",
    description:
      "Satu set berisi tiga pin button ilustrasi chibi bertema musik, dengan nama Tomoya dan Toru pada desain. Cocok untuk menghias tas, pouch, atau koleksi pribadi. Harga tercantum untuk satu set.",
    careDetails: [
      "Lap permukaan pin dengan kain lembut dan kering.",
      "Hindari terkena air dan bahan kimia secara langsung.",
      "Simpan di tempat sejuk dan kering agar ilustrasi tetap terjaga.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    material: "Pin button dengan cetak ilustrasi",
    tags: ["Pin Button", "Chibi Music Series", "Set 3 Pcs", "Pins & Badges"],
  },
  {
    name: "Webbing Pin Ribbon & Beads",
    slug: "slingback-mules-kulit-sintetis-6",
    brandSlug: "orobiishop-originals",
    category: "pria",
    subcategory: "Aksesoris",
    price: 13000,
    isNew: true,
    image: "/orobiishop-product-webbing-pin-ribbon-beads.png",
    colors: [
      { name: "Ribbon Star", hex: "#E84B5C" },
      { name: "Brown Heart", hex: "#69493D" },
    ],
    sizes: ["1 Pcs"],
    variantLabel: "Desain",
    sizeLabel: "Isi",
    priceUnit: "per pcs",
    sizeGuideTitle: "Detail Webbing Pin",
    sizeGuide: [
      "Pilihan desain: Ribbon Star atau Brown Heart.",
      "Ukuran fisik tidak dicantumkan pada materi produk.",
    ],
    sizeGuideNote: "Harga Rp13.000 berlaku untuk satu pcs.",
    description:
      "Aksesori webbing pin dari pita dekoratif, dihiasi beads dan charm. Tersedia dengan detail bintang merah atau hati biru; cocok untuk mempercantik tas atau outfit. Harga berlaku per pcs.",
    careDetails: [
      "Jaga pita dan hiasan beads tetap kering.",
      "Hindari menarik atau menekuk bagian pita secara berlebihan.",
      "Simpan terpisah dari benda tajam agar hiasan tetap rapi.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    material: "Pita webbing dekoratif, beads, dan charm",
    tags: ["Webbing Pin", "Ribbon", "Beads", "Aksesori Tas"],
  },
  {
    name: "Pin Badge Ilustrasi Olive Edition",
    slug: "tote-bag-kanvas-kerja-harian-7",
    brandSlug: "chibi-series",
    category: "pria",
    subcategory: "Aksesoris",
    price: 18000,
    isNew: true,
    image: "/orobiishop-product-tote-bag-kanvas-kerja-harian.jpg",
    colors: [
      { name: "Karakter Olive", hex: "#85876A" },
      { name: "Karakter Pink", hex: "#E78AAA" },
    ],
    sizes: ["32 mm", "44 mm", "58 mm"],
    variantLabel: "Karakter",
    sizeLabel: "Diameter pin",
    priceUnit: "per pcs",
    sizeGuide: [
      "32 mm — pin kecil dengan tampilan yang ringkas.",
      "44 mm — ukuran sedang untuk ilustrasi yang lebih terlihat.",
      "58 mm — ukuran besar agar detail karakter lebih menonjol.",
    ],
    material: "Logam dengan permukaan finishing ilustrasi",
    description:
      "Pin badge ilustrasi chibi edisi olive untuk memberi sentuhan personal pada tas, pouch, atau jaket. Harga tertera untuk satu pcs.",
    careDetails: [
      "Hindari terkena air dan bahan kimia secara langsung.",
      "Lap permukaan pin dengan kain lembut dan kering.",
      "Simpan di tempat sejuk dan kering agar ilustrasi tetap terjaga.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    tags: ["Pin Badge", "Ilustrasi Chibi", "Olive Edition", "Pins & Badges"],
  },
  {
    name: "Pin Button Megan Pink Edition",
    slug: "blazer-oversized-oat-8",
    brandSlug: "pop-idol-series",
    category: "pria",
    subcategory: "Aksesoris",
    price: 15000,
    isNew: true,
    image: "/orobiishop-product-blazer-oversized-oat.jpg",
    colors: [
      { name: "Pink Edition", hex: "#E78AAA" },
      { name: "Glossy Pink", hex: "#D97EAA" },
    ],
    sizes: ["32 mm", "44 mm", "58 mm"],
    variantLabel: "Varian",
    sizeLabel: "Diameter pin",
    priceUnit: "per pcs",
    sizeGuide: [
      "32 mm — pin kecil dengan tampilan yang ringkas.",
      "44 mm — ukuran sedang untuk ilustrasi yang lebih terlihat.",
      "58 mm — ukuran besar agar detail karakter lebih menonjol.",
    ],
    material: "Pin button logam dengan permukaan glossy",
    description:
      "Pin button Megan Pink Edition untuk memberi sentuhan pop culture pada tas, pouch, atau jaket. Harga tertera untuk satu pcs.",
    careDetails: [
      "Hindari terkena air dan bahan kimia secara langsung.",
      "Lap permukaan pin dengan kain lembut dan kering.",
      "Simpan di tempat sejuk dan kering agar ilustrasi tetap terjaga.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    tags: ["Pin Button", "Megan", "Pink Edition", "Pins & Badges"],
  },
  {
    name: "Anting Geometris Lapis Emas 18K",
    brandSlug: "svara-studio",
    category: "wanita",
    subcategory: "Aksesoris",
    price: 159000,
    originalPrice: 199000,
    material: "Kuningan Lapis Emas 18K",
    tags: ["Aksesoris", "Anting"],
  },
  {
    name: "Ganci NFC Custom Beads",
    slug: "kaftan-sutra-viscose-pesta-10",
    brandSlug: "orobiishop-originals",
    category: "anak",
    subcategory: "Aksesoris",
    price: 10000,
    isNew: true,
    image: "/orobiishop-product-nfc-custom-keychain.png",
    colors: [{ name: "NFC Custom", hex: "#E7A8E8" }],
    sizes: ["1 Pcs"],
    variantLabel: "Desain",
    sizeLabel: "Isi",
    priceUnit: "per pcs",
    sizeGuideTitle: "Detail Gantungan NFC",
    sizeGuide: [
      "Fitur NFC dapat diprogram untuk membuka tautan digital.",
      "Harga pada gambar berlaku untuk satu pcs.",
    ],
    sizeGuideNote:
      "Tautan NFC dapat diarahkan ke Spotify, media sosial, atau kartu digital.",
    description:
      "Gantungan kunci NFC custom dengan detail beads dan charm dekoratif. Tag NFC dapat diprogram untuk membuka tautan Spotify, media sosial, atau kartu digital. Harga berlaku per pcs.",
    careDetails: [
      "Lap permukaan dengan kain lembut dan kering.",
      "Hindari menarik rangkaian beads dan charm secara berlebihan.",
      "Simpan terpisah dari benda tajam agar permukaan tidak tergores.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    material: "Tag NFC, beads, charm, dan gantungan logam",
    tags: ["Ganci NFC", "NFC Tag", "Custom", "Beads"],
  },
  {
    name: "Sneakers Kanvas Low-Top Putih",
    brandSlug: "langkah-co",
    category: "wanita",
    subcategory: "Sepatu",
    price: 369000,
    material: "Kanvas Organik & Sol Karet Alami",
    tags: ["Sneakers", "Sepatu Santai"],
  },
  {
    name: "Die-Cut Sticker Chibi Casual & Princess Set",
    slug: "outer-kebaya-kontemporer-bordir-12",
    brandSlug: "chibi-sticker-series",
    category: "sports",
    subcategory: "Aksesoris",
    price: 15000,
    isNew: true,
    image: "/orobiishop-product-outer-kebaya-kontemporer.jpg",
    colors: [
      { name: "Set Chibi Duo", hex: "#65527D" },
      { name: "Vinyl Glossy", hex: "#E78AAA" },
      { name: "Matte", hex: "#A38F85" },
      { name: "Hologram", hex: "#B9A7D3" },
    ],
    sizes: ["± 5 cm", "± 7 cm", "± 9 cm"],
    variantLabel: "Desain / finishing",
    sizeLabel: "Tinggi stiker",
    priceUnit: "per set (2 pcs)",
    sizeGuide: [
      "± 5 cm — tinggi tiap stiker sekitar 5 cm; lebar mengikuti bentuk potongan.",
      "± 7 cm — tinggi tiap stiker sekitar 7 cm; lebar mengikuti bentuk potongan.",
      "± 9 cm — tinggi tiap stiker sekitar 9 cm; lebar mengikuti bentuk potongan.",
    ],
    sizeGuideTitle: "Panduan Ukuran Stiker",
    sizeGuideNote:
      "Tinggi diukur dari bagian atas ke bawah tiap stiker; lebar mengikuti kontur potongan karakter.",
    material: "Vinyl die-cut",
    description:
      "Set berisi dua stiker die-cut karakter chibi bergaya casual dan princess. Pilih ukuran tinggi stiker; lebar mengikuti bentuk masing-masing karakter. Harga tertera untuk satu set isi 2 pcs.",
    careDetails: [
      "Tempelkan pada permukaan yang bersih, kering, dan rata.",
      "Hindari menggosok permukaan stiker secara berlebihan.",
      "Untuk daya rekat optimal, tekan stiker merata setelah ditempel.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    tags: ["Die-Cut Sticker", "Chibi", "Casual", "Princess", "Set 2 Pcs"],
  },

  // PRIA (11 items)
  {
    name: "Kemeja Oxford Lengan Panjang",
    brandSlug: "karsa-menswear",
    category: "pria",
    subcategory: "Pakaian",
    price: 289000,
    originalPrice: 359000,
    isBestSeller: true,
    material: "100% Katun Oxford",
    tags: ["Kemeja Pria", "Kantor", "Oxford"],
  },
  {
    name: "Kemeja Batik Slim-Fit Kawung",
    brandSlug: "tenun-raya",
    category: "pria",
    subcategory: "Batik",
    price: 399000,
    originalPrice: 499000,
    isBestSeller: true,
    material: "Katun Primisima 60s",
    tags: ["Batik", "Batik Pria", "Kondangan"],
  },
  {
    name: "Sticker Card Chibi Helmet Series — Set 3 Pcs",
    slug: "celana-chino-tapered-khaki-15",
    brandSlug: "chibi-sticker-series",
    category: "wanita",
    subcategory: "Aksesoris",
    price: 25000,
    isNew: true,
    image: "/orobiishop-product-celana-chino-tapered-khaki.jpg",
    colors: [
      { name: "Vinyl Glossy", hex: "#E78AAA" },
      { name: "Matte", hex: "#8D839E" },
      { name: "Hologram", hex: "#B9A7D3" },
    ],
    sizes: ["± 5.5 × 8.5 cm"],
    variantLabel: "Finishing",
    sizeLabel: "Ukuran kartu",
    priceUnit: "per set (3 pcs)",
    sizeGuide: [
      "Set berisi 3 kartu stiker karakter chibi berhelm dengan pose berbeda.",
      "Ukuran tiap kartu sekitar 5.5 × 8.5 cm.",
    ],
    sizeGuideTitle: "Panduan Ukuran Sticker Card",
    sizeGuideNote:
      "Ukuran kartu diukur dari sisi ke sisi; toleransi potongan dapat bervariasi tipis.",
    material: "Sticker card vinyl laminasi",
    description:
      "Set sticker card berisi tiga karakter chibi berhelm dengan pose berbeda. Tiap kartu berukuran sekitar 5.5 × 8.5 cm. Harga tertera untuk satu set isi 3 pcs.",
    careDetails: [
      "Tempelkan pada permukaan yang bersih, kering, dan rata.",
      "Hindari menekuk kartu atau menggosok lapisan laminasinya.",
      "Simpan di tempat kering dan jauh dari panas berlebih.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    tags: ["Sticker Card", "Chibi Helmet", "Sticker Pack", "Set 3 Pcs"],
  },
  {
    name: "Sneakers Kulit Minimalis Pria",
    brandSlug: "langkah-co",
    category: "pria",
    subcategory: "Sepatu",
    price: 549000,
    originalPrice: 679000,
    isBestSeller: true,
    material: "Full-Grain Faux Leather",
    tags: ["Sneakers Pria", "Sepatu Pria"],
  },
  {
    name: "Kaos Crewneck Heavyweight",
    brandSlug: "bumi-linen",
    category: "pria",
    subcategory: "Pakaian",
    price: 169000,
    originalPrice: 219000,
    isEco: true,
    material: "Katun Organik 240gsm",
    tags: ["Kaos Pria", "Eco Edit", "Basic"],
  },
  {
    name: "Die-Cut Sticker Sage Hands Illustration",
    slug: "jaket-harrington-anti-air-18",
    brandSlug: "illustration-series",
    category: "sports",
    subcategory: "Aksesoris",
    price: 15000,
    isNew: true,
    image: "/orobiishop-product-jaket-harrington-anti-air.jpg",
    colors: [
      { name: "Vinyl Glossy", hex: "#88A878" },
      { name: "Matte", hex: "#6F8964" },
      { name: "Hologram", hex: "#AFC59A" },
    ],
    sizes: ["± 6 cm", "± 8 cm"],
    variantLabel: "Finishing",
    sizeLabel: "Tinggi stiker",
    priceUnit: "per pcs",
    sizeGuide: [
      "± 6 cm — tinggi stiker sekitar 6 cm; lebar mengikuti bentuk ilustrasi.",
      "± 8 cm — tinggi stiker sekitar 8 cm; lebar mengikuti bentuk ilustrasi.",
    ],
    sizeGuideTitle: "Panduan Ukuran Stiker",
    sizeGuideNote:
      "Tinggi diukur dari bagian atas ke bawah ilustrasi; lebar mengikuti kontur potongan die-cut.",
    material: "Vinyl die-cut",
    description:
      "Sticker die-cut Sage Hands dengan ilustrasi grafis hijau sage. Cocok untuk menghias laptop, notebook, atau casing. Harga tertera untuk satu pcs.",
    careDetails: [
      "Tempelkan pada permukaan yang bersih, kering, dan rata.",
      "Hindari menggosok permukaan stiker secara berlebihan.",
      "Untuk daya rekat optimal, tekan stiker merata setelah ditempel.",
    ],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    tags: ["Die-Cut Sticker", "Sage Hands", "Illustration", "Stickers"],
  },
  {
    name: "Loafers Penny Suede Coklat",
    brandSlug: "langkah-co",
    category: "pria",
    subcategory: "Sepatu",
    price: 479000,
    material: "Micro-Suede Premium",
    tags: ["Loafers", "Sepatu Formal"],
  },
  {
    name: "Tas Selempang Urban Nylon",
    brandSlug: "saku-co",
    category: "pria",
    subcategory: "Tas",
    price: 279000,
    originalPrice: 349000,
    isBestSeller: true,
    material: "Ballistic Nylon Daur Ulang",
    tags: ["Tas Pria", "Crossbody", "Eco Edit"],
  },
  {
    name: "Ikat Pinggang Kulit Reversible",
    brandSlug: "karsa-menswear",
    category: "pria",
    subcategory: "Aksesoris",
    price: 199000,
    material: "Kulit Sintetis Tebal & Gesper Alloy",
    tags: ["Ikat Pinggang", "Aksesoris Pria"],
  },
  {
    name: "Kemeja Linen Resort Lengan Pendek",
    brandSlug: "bumi-linen",
    category: "pria",
    subcategory: "Pakaian",
    price: 269000,
    isNew: true,
    isEco: true,
    image: "/orobiishop-product-kemeja-linen-resort.jpg",
    material: "100% Linen Alami",
    tags: ["Kemeja Linen", "Santai", "Eco Edit"],
  },
  {
    name: "Ransel Laptop 15 Inci Commuter",
    brandSlug: "saku-co",
    category: "pria",
    subcategory: "Tas",
    price: 449000,
    originalPrice: 559000,
    material: "Poliester Daur Ulang Anti-Air",
    tags: ["Ransel", "Tas Kerja"],
  },

  // SPORTS (11 items)
  {
    name: "Sepatu Lari Nitro Cloud v2",
    brandSlug: "veloce-run",
    category: "sports",
    subcategory: "Sepatu",
    price: 899000,
    originalPrice: 1199000,
    isBestSeller: true,
    material: "Engineered Mesh & Foam EVA",
    tags: ["Sepatu Lari", "Running", "Sneakers Pria"],
  },
  {
    name: "Kaos Lari Dry-Tech Ultralight",
    brandSlug: "veloce-run",
    category: "sports",
    subcategory: "Activewear",
    price: 199000,
    originalPrice: 249000,
    isNew: true,
    material: "Poliester Mikro Perforasi",
    tags: ["Kaos Olahraga", "Lari"],
  },
  {
    name: "Legging Yoga High-Support",
    brandSlug: "rimba-active",
    category: "sports",
    subcategory: "Activewear",
    price: 329000,
    isBestSeller: true,
    material: "Nilon Spandeks 4-Way Stretch",
    tags: ["Legging", "Yoga", "Gym"],
  },
  {
    name: "Sports Bra Medium Impact Sage",
    brandSlug: "rimba-active",
    category: "sports",
    subcategory: "Activewear",
    price: 229000,
    originalPrice: 289000,
    isNew: true,
    material: "Nilon Daur Ulang Lembut",
    tags: ["Sports Bra", "Eco Edit", "Pilates"],
  },
  {
    name: "Jaket Windbreaker Trail Packable",
    brandSlug: "rimba-active",
    category: "sports",
    subcategory: "Activewear",
    price: 459000,
    originalPrice: 579000,
    material: "Ripstop Ultralight",
    tags: ["Jaket Lari", "Outdoor"],
  },
  {
    name: "Celana Pendek Lari 5-Inch Split",
    brandSlug: "veloce-run",
    category: "sports",
    subcategory: "Activewear",
    price: 219000,
    material: "Micro-Polyester Cepat Kering",
    tags: ["Celana Lari", "Gym"],
  },
  {
    name: "Tas Gym Duffel Kompartemen Sepatu",
    brandSlug: "veloce-run",
    category: "sports",
    subcategory: "Tas",
    price: 349000,
    originalPrice: 429000,
    material: "Kanvas Nilon Tahan Air",
    tags: ["Tas Gym", "Duffel"],
  },
  {
    name: "Sepatu Training Cross-Fit Grip",
    brandSlug: "veloce-run",
    category: "sports",
    subcategory: "Sepatu",
    price: 749000,
    originalPrice: 929000,
    isNew: true,
    material: "Knit Upper & Sol Karet Datar",
    tags: ["Sepatu Gym", "Training"],
  },
  {
    name: "Topi Lari Breathable Reflect",
    brandSlug: "rimba-active",
    category: "sports",
    subcategory: "Aksesoris",
    price: 129000,
    material: "Mesh Ringan",
    tags: ["Topi Lari", "Aksesoris Sports"],
  },
  {
    name: "Botol Minum Insulated 750ml",
    brandSlug: "rimba-active",
    category: "sports",
    subcategory: "Aksesoris",
    price: 189000,
    originalPrice: 239000,
    isEco: true,
    material: "Stainless Steel 304 Bebas BPA",
    tags: ["Botol Minum", "Eco Edit"],
  },
  {
    name: "Kaos Kaki Kompresi Lari (3 Pasang)",
    brandSlug: "veloce-run",
    category: "sports",
    subcategory: "Aksesoris",
    price: 149000,
    material: "Katun Combed & Elastane",
    tags: ["Kaos Kaki", "Lari"],
  },

  // ANAK (11 items)
  {
    name: "Setelan Kaos & Celana Katun Anak",
    brandSlug: "kecilku",
    category: "anak",
    subcategory: "Pakaian",
    price: 159000,
    originalPrice: 199000,
    isBestSeller: true,
    isEco: true,
    material: "100% Katun Organik",
    tags: ["Baju Anak", "Eco Edit"],
  },
  {
    name: "Dress Anak Motif Bunga Tropis",
    brandSlug: "kecilku",
    category: "anak",
    subcategory: "Pakaian",
    price: 189000,
    isNew: true,
    material: "Katun Voile Lembut",
    tags: ["Dress Anak", "Perempuan"],
  },
  {
    name: "Sneakers Anak Perekat Velcro",
    brandSlug: "langkah-co",
    category: "anak",
    subcategory: "Sepatu",
    price: 249000,
    originalPrice: 299000,
    isBestSeller: true,
    material: "Kanvas & Sol Ringan Fleksibel",
    tags: ["Sepatu Anak", "Sneakers"],
  },
  {
    name: "Kemeja Batik Anak Lengan Pendek",
    brandSlug: "tenun-raya",
    category: "anak",
    subcategory: "Pakaian",
    price: 199000,
    originalPrice: 249000,
    material: "Katun Prima Halus",
    tags: ["Batik Anak", "Batik"],
  },
  {
    name: "Ransel Sekolah Anak Mini Dino",
    brandSlug: "saku-co",
    category: "anak",
    subcategory: "Tas",
    price: 219000,
    isNew: true,
    material: "Nilon Ringan Anti-Air",
    tags: ["Tas Sekolah", "Tas Anak"],
  },
  {
    name: "Jaket Hoodie Fleece Anak Hangat",
    brandSlug: "kecilku",
    category: "anak",
    subcategory: "Pakaian",
    price: 229000,
    originalPrice: 279000,
    material: "Cotton Fleece 280gsm",
    tags: ["Hoodie Anak", "Jaket"],
  },
  {
    name: "Sandal Gunung Anak Ringan",
    brandSlug: "rimba-active",
    category: "anak",
    subcategory: "Sepatu",
    price: 179000,
    material: "Webbing Nilon & EVA",
    tags: ["Sandal Anak", "Outdoor"],
  },
  {
    name: "Piyama Katun Bambu Anak (2-8 Thn)",
    brandSlug: "kecilku",
    category: "anak",
    subcategory: "Pakaian",
    price: 169000,
    isEco: true,
    material: "Bamboo Cotton Hypoallergenic",
    tags: ["Piyama Anak", "Eco Edit"],
  },
  {
    name: "Topi Bucket Hat Reversible Anak",
    brandSlug: "kecilku",
    category: "anak",
    subcategory: "Aksesoris",
    price: 99000,
    originalPrice: 129000,
    material: "Katun Twill",
    tags: ["Topi Anak", "Aksesoris"],
  },
  {
    name: "Celana Chino Elastis Anak Laki-laki",
    brandSlug: "karsa-menswear",
    category: "anak",
    subcategory: "Pakaian",
    price: 189000,
    material: "Cotton Stretch",
    tags: ["Celana Anak", "Chino"],
  },
  {
    name: "Tas Bekal Insulated Anak",
    brandSlug: "saku-co",
    category: "anak",
    subcategory: "Tas",
    price: 139000,
    material: "Kanvas Lapis Thermal",
    tags: ["Lunch Bag", "Tas Anak"],
  },

  // LUXURY (10 items)
  {
    name: "Tas Bahu Kulit Nabati Signature",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Tas",
    price: 2499000,
    originalPrice: 2999000,
    isBestSeller: true,
    material: "100% Vegetable-Tanned Calfskin",
    tags: ["Tas Desainer", "Luxury", "Kulit Asli"],
  },
  {
    name: "Gaun Slip Sutra Mulberry",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Pakaian",
    price: 1899000,
    isNew: true,
    material: "100% Mulberry Silk 22-Momme",
    tags: ["Sutra", "Dress Luxury", "Pesta"],
  },
  {
    name: "Blazer Wol Tailored Itali",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Pakaian",
    price: 2799000,
    originalPrice: 3299000,
    material: "Super 120s Virgin Wool",
    tags: ["Blazer Luxury", "Tailored"],
  },
  {
    name: "Sepatu Oxford Kulit Patina Tangan",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Sepatu",
    price: 2199000,
    isBestSeller: true,
    material: "Hand-Burnished Box Calf",
    tags: ["Sepatu Kulit", "Formal", "Luxury"],
  },
  {
    name: "Syal Sutra Batik Tulis Eksklusif",
    brandSlug: "tenun-raya",
    category: "luxury",
    subcategory: "Aksesoris",
    price: 1299000,
    originalPrice: 1599000,
    isEco: true,
    material: "Sutra ATBM Pewarna Alam",
    tags: ["Syal Sutra", "Batik Tulis", "Eco Edit"],
  },
  {
    name: "Clutch Anyaman Kulit Artisan",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Tas",
    price: 1699000,
    isNew: true,
    material: "Woven Nappa Leather",
    tags: ["Clutch", "Tas Pesta", "Luxury"],
  },
  {
    name: "Jam Tangan Minimalis Sapphire Dial",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Aksesoris",
    price: 3199000,
    originalPrice: 3799000,
    material: "316L Stainless Steel & Sapphire Glass",
    tags: ["Jam Tangan", "Luxury"],
  },
  {
    name: "Kemeja Sutra Tenun Pria",
    brandSlug: "tenun-raya",
    category: "luxury",
    subcategory: "Pakaian",
    price: 1499000,
    material: "Sutra Tenun Tangan",
    tags: ["Kemeja Sutra", "Batik", "Luxury"],
  },
  {
    name: "Heels Stiletto Suede Satin",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Sepatu",
    price: 1799000,
    originalPrice: 2199000,
    material: "Italian Kid Suede",
    tags: ["Heels", "Luxury", "Pesta"],
  },
  {
    name: "Kacamata Hitam Asetat Handcrafted",
    brandSlug: "svara-studio",
    category: "luxury",
    subcategory: "Aksesoris",
    price: 1199000,
    isNew: true,
    material: "Mazzucchelli Acetate & Lensa UV400",
    tags: ["Kacamata", "Luxury"],
  },
  {
    name: "Cardholder Kulit Buaya Emboss",
    brandSlug: "atelier-nusa",
    category: "luxury",
    subcategory: "Aksesoris",
    price: 899000,
    material: "Full-Grain Embossed Leather",
    tags: ["Dompet", "Cardholder"],
  },

  // BEAUTY (9 items -> total 61)
  {
    name: "Serum Niacinamide 10% + Centella",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 149000,
    originalPrice: 189000,
    isBestSeller: true,
    isEco: true,
    material: "Formula Vegan Tanpa Alkohol",
    tags: ["Skincare", "Serum", "Eco Edit"],
  },
  {
    name: "Sunscreen Gel SPF 50+ PA++++",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 129000,
    isBestSeller: true,
    material: "UV Filter Ringan Tanpa Whitecast",
    tags: ["Skincare", "Sunscreen"],
  },
  {
    name: "Velvet Lip Tint Shade Terracotta",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 99000,
    originalPrice: 129000,
    isNew: true,
    material: "Diperkaya Squalane & Vitamin E",
    tags: ["Lip Tint", "Makeup"],
  },
  {
    name: "Cushion Foundation Dewy Finish",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 219000,
    originalPrice: 269000,
    isBestSeller: true,
    material: "Medium-to-Full Coverage SPF 35",
    tags: ["Makeup", "Cushion"],
  },
  {
    name: "Moisturizer Barrier Ceramide Cream",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 169000,
    isEco: true,
    material: "5x Ceramide & Panthenol",
    tags: ["Skincare", "Moisturizer"],
  },
  {
    name: "Eau de Parfum Santal & Teh Putih 50ml",
    brandSlug: "atelier-nusa",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 499000,
    originalPrice: 599000,
    isNew: true,
    material: "Botanical Fragrance Oil 20%",
    tags: ["Parfum", "Wewangian"],
  },
  {
    name: "Facial Wash Gentle Amino Acid",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 89000,
    isEco: true,
    material: "pH Seimbang 5.5 Bebas Sulfat",
    tags: ["Skincare", "Cleanser", "Eco Edit"],
  },
  {
    name: "Retinol Bakuchiol Night Oil 20ml",
    brandSlug: "embun-skin",
    category: "beauty",
    subcategory: "Skincare & Makeup",
    price: 199000,
    originalPrice: 249000,
    material: "1% Bakuchiol & Rosehip Oil",
    tags: ["Skincare", "Anti-Aging"],
  },
  {
    name: "Set Kuas Makeup Vegan (5 Pcs)",
    brandSlug: "svara-studio",
    category: "beauty",
    subcategory: "Aksesoris",
    price: 179000,
    isEco: true,
    material: "Serat Taklon Halus & Gagang Bambu",
    tags: ["Makeup Brush", "Aksesoris Beauty"],
  },
  {
    name: "Pouch Kosmetik Kulit Sintetis Travel",
    brandSlug: "saku-co",
    category: "beauty",
    subcategory: "Aksesoris",
    price: 149000,
    originalPrice: 189000,
    material: "Waterproof Saffiano PU",
    tags: ["Pouch", "Travel"],
  },
];

const COLOR_PRESETS: Record<string, { name: string; hex: string }[]> = {
  wanita: [
    { name: "Hitam", hex: "#1C1C1C" },
    { name: "Putih Gading", hex: "#F5F2EB" },
    { name: "Terracotta", hex: "#C85A32" },
    { name: "Sage", hex: "#6E8B74" },
  ],
  pria: [
    { name: "Hitam", hex: "#1C1C1C" },
    { name: "Navy", hex: "#1E2B48" },
    { name: "Khaki", hex: "#B7A68B" },
    { name: "Abu-abu", hex: "#767676" },
  ],
  sports: [
    { name: "Obsidian", hex: "#18181B" },
    { name: "Cobalt", hex: "#2563EB" },
    { name: "Sage", hex: "#4A6B5D" },
    { name: "Putih", hex: "#F4F4F5" },
  ],
  anak: [
    { name: "Kuning Mustard", hex: "#E0A43B" },
    { name: "Biru Langit", hex: "#6BA4D9" },
    { name: "Coral", hex: "#E07A5F" },
  ],
  luxury: [
    { name: "Hitam Pekat", hex: "#121212" },
    { name: "Espresso", hex: "#4B3224" },
    { name: "Champagne", hex: "#D8C7AE" },
  ],
  beauty: [
    { name: "Natural", hex: "#E6C7B3" },
    { name: "Terracotta", hex: "#C85A32" },
    { name: "Rosewood", hex: "#9E5B5B" },
  ],
};

function getSizesForProduct(p: SeedProduct): string[] {
  if (p.sizes) return p.sizes;
  if (p.subcategory === "Sepatu") {
    return p.category === "anak"
      ? ["28", "30", "32", "34", "36"]
      : ["37", "38", "39", "40", "41", "42", "43"];
  }
  if (p.subcategory === "Tas" || p.subcategory === "Aksesoris" || p.subcategory === "Skincare & Makeup") {
    return ["All Size"];
  }
  if (p.category === "anak") {
    return ["2-3 Thn", "4-5 Thn", "6-7 Thn", "8-9 Thn"];
  }
  return ["S", "M", "L", "XL"];
}

export const PRODUCTS: Product[] = RAW_PRODUCTS.flatMap((item, idx): Product[] => {
  if (item.brandSlug === "svara-studio") return [];

  const brand = BRANDS.find((b) => b.slug === item.brandSlug) ?? BRANDS[0];
  const id = `prd-${String(idx + 1).padStart(3, "0")}`;
  const slug = item.slug ?? `${item.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}-${idx + 1}`;
  const rating = item.rating ?? Number((4.4 + ((idx * 7) % 6) * 0.1).toFixed(1));
  const reviewCount = item.reviewCount ?? 12 + ((idx * 13) % 85);
  const stock = 8 + ((idx * 5) % 42);

  return [{
    id,
    slug,
    name: item.name,
    brandSlug: brand.slug,
    brandName: brand.name,
    category: item.category,
    subcategory: item.subcategory,
    price: item.price,
    originalPrice: item.originalPrice,
    images: item.image
      ? [item.image]
      : [
          `https://picsum.photos/seed/kainku-${id}-a/600/800`,
          `https://picsum.photos/seed/kainku-${id}-b/600/800`,
          `https://picsum.photos/seed/kainku-${id}-c/600/800`,
        ],
    colors: item.colors ?? COLOR_PRESETS[item.category] ?? COLOR_PRESETS.wanita,
    sizes: getSizesForProduct(item),
    stock,
    rating,
    reviewCount,
    isNew: item.isNew,
    isBestSeller: item.isBestSeller,
    isEco: item.isEco,
    isLimitedEdition: item.isLimitedEdition,
    variantLabel: item.variantLabel,
    sizeLabel: item.sizeLabel,
    priceUnit: item.priceUnit,
    sizeGuide: item.sizeGuide,
    sizeGuideTitle: item.sizeGuideTitle,
    sizeGuideNote: item.sizeGuideNote,
    material: item.material,
    description:
      item.description ??
      `${item.name} dari ${brand.name} dirancang untuk kenyamanan maksimal dengan sentuhan estetika modern. Menggunakan ${item.material.toLowerCase()} yang ringan dan tahan lama untuk menunjang aktivitas harian maupun acara spesial Anda.`,
    careDetails: item.careDetails ?? [
      `Material utama: ${item.material}`,
      "Cuci lembut dengan suhu air maksimal 30°C atau lap dengan kain lembap untuk aksesori.",
      "Hindari pemutih dan pengering bersuhu tinggi.",
      "Simpan di tempat sejuk dan kering agar bentuk tetap terjaga.",
    ],
    reviews: item.reviews ?? [
      {
        id: `rev-${id}-1`,
        author: "Nadia Putri",
        rating: 5,
        date: "14 Nov 2026",
        comment:
          "Bahannya adem banget dan jahitannya rapi. Pengiriman dari Orobiishop juga cepat!",
        sizePurchased: getSizesForProduct(item)[1] ?? "All Size",
        verified: true,
      },
      {
        id: `rev-${id}-2`,
        author: "Dimas Pratama",
        rating: 4,
        date: "02 Nov 2026",
        comment:
          "Sesuai foto dan deskripsi. Ukurannya pas di badan, bakal repeat order warna lain.",
        sizePurchased: getSizesForProduct(item)[0] ?? "All Size",
        verified: true,
      },
    ],
    tags: item.tags,
  }];
});

export const HERO_SLIDES = [
  {
    id: "slide-1",
    badge: "KOLEKSI TERBARU 2026",
    title: "Koleksi Pin & Stiker Orisinal untuk Ekspresimu",
    subtitle:
      "Temukan pilihan pin button, stiker, dan pernak-pernik ilustrasi orisinal yang seru untuk tas, pouch, atau koleksi pribadimu.",
    ctaLabel: "Belanja Sekarang",
    ctaHref: "/kategori/wanita",
    image: "/orobiishop-hero-keychains.webp",
  },
  {
    id: "slide-2",
    badge: "BIG SALE HINGGA 50%",
    title: "Pekan Gaya & Promo Akhir Bulan",
    subtitle:
      "Nikmati diskon 15% untuk pin, stiker, dan keychain dengan kode voucher OROBIISHOP15.",
    ctaLabel: "Lihat Promo",
    ctaHref: "/promo",
    image: "/orobiishop-hero-pins.webp",
  },
  {
    id: "slide-3",
    badge: "Sia saha ini?",
    title: "Owh ini ceunah Agency slebew melebew",
    subtitle: "cari tau tentang orang orang hebad ini",
    ctaLabel: "HAYUUUKKK..",
    ctaHref: "/thread#panduan-capsule-wardrobe-berkelanjutan",
    image: "/orobiishop-hero-team.webp",
  },
];

export const POPULAR_SEARCHES = [
  "Sticker Pack",
  "Custom Stiker",
  "Stiker Vinyl",
  "Pin Button",
  "Bundle Hemat",
  "Gantungan Kunci",
];

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    slug: "padupadan-linen-untuk-iklim-tropis",
    title: "5 Cara Mix & Match Pin dan Badge di Tas, Pouch, atau Jaket",
    category: "Koleksi Pin",
    readTime: "4 menit baca",
    date: "22 Nov 2026",
    excerpt:
      "Pin button dan badge kreatif jadi cara paling praktis untuk memberi sentuhan personal pada barang harian tanpa terlihat berlebihan.",
    image: "/orobiishop-editorial-pins.jpg",
    content: [
      "Pin button dan badge kreatif jadi cara paling praktis untuk memberi sentuhan personal pada barang harian tanpa terlihat berlebihan.",
      "Untuk tampilan kasual ke kampus atau nongkrong, pasang satu atau dua pin karakter di bagian depan tote bag kanvas atau pouch serbaguna.",
      "Padukan desain pin dengan warna dasar tas atau jaket yang kontras—seperti warna netral atau pastel—agar detail ilustrasinya langsung menonjol.",
    ],
  },
  {
    slug: "mengenal-batik-kontemporer-untuk-kerja",
    title: "Mengenal Stiker Vinyl & Die-Cut: Dari Laptop hingga Meja Belajar",
    category: "Stiker & Ilustrasi",
    readTime: "5 menit baca",
    date: "18 Nov 2026",
    excerpt:
      "Stiker vinyl dan die-cut kini banyak dipakai bukan hanya untuk koleksi, tapi juga untuk menata casing laptop, tumbler, hingga sudut meja belajar.",
    image: "/orobiishop-editorial-keychains.jpg",
    content: [
      "Stiker vinyl dan die-cut kini banyak dipakai bukan hanya untuk koleksi, tapi juga untuk menata casing laptop, tumbler, hingga sudut meja belajar.",
      "Untuk gaya meja kerja atau belajar yang rapi, susun beberapa stiker ilustrasi dengan tema senada dan beri jarak antar-stiker agar tidak terlalu penuh.",
    ],
  },
  {
    slug: "panduan-capsule-wardrobe-berkelanjutan",
    title: "Narava X Orobiishop Hebad Gurinjay Mantep Keren",
    category: "Orang-Orang Coolyeah",
    readTime: "6 menit baca",
    date: "10 Nov 2026",
    excerpt:
      "Narava ialah kelompok hebad gurinjay anjay GG yang diwakili Niyaferuzia AE Cilandak hebad sehebad-hebadnya, ngalahin CEO perusahaan atas Unilever. Bersama Annisa pemilik orobi kalcer mereka ini CS banget chemistri +10000000000 sigma kerja bagus.",
    image: "/orobiishop-editorial-community.jpeg",
    boldTerms: [
      "Niyaferuzia",
      "Annisa",
      "Hani",
      "Andika",
      "Ayesha",
      "Zaina",
      "Ryuu",
    ],
    content: [
      "Narava ialah kelompok hebad gurinjay anjay GG yang diwakili Niyaferuzia AE Cilandak hebad sehebad-hebadnya, ngalahin CEO perusahaan atas Unilever. Bersama Annisa pemilik orobi kalcer mereka ini CS banget chemistri +10000000000 sigma kerja bagus.",
      "Anggota Narava ada: Hani alias Hanirei (emo), Andika (Hexalab), Ayesha Dji (Osmo Hebad), Zaina alias Inuy (ketua kelas periode 10, amin motor Scoopy), dan Ryuu (koding bekasea).",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
