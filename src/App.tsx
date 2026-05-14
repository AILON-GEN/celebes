import { motion } from 'motion/react';
import { 
  Leaf, 
  MapPin, 
  ShieldCheck, 
  Zap, 
  Users, 
  Globe, 
  ChevronRight, 
  Menu,
  X,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  ArrowRight,
  Cpu,
  Sprout,
  CheckCircle2,
  HelpCircle,
  Award,
  Globe2,
  Search
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

// --- Types ---
interface NavLink {
  name: string;
  href: string;
}

interface Product {
  title: string;
  list: string;
  img: string;
}

interface Article {
  date: string;
  title: string;
  excerpt: string;
}

interface Value {
  name: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

// --- Translations ---
const translations = {
  English: {
    heroTitle: "Future.",
    heroSubtitle1: "Connecting",
    heroSubtitle2: "Sulawesi to the",
    heroDesc: "The leading digital bridge connecting Sulawesi's agricultural wealth to the global market through Nano-Organic Technology innovation and AI Management.",
    exploreCatalog: "Explore Catalog",
    learnMission: "Learn Our Mission",
    coreValues: "Core Values",
    sustainability: "Sustainability",
    modernity: "Modernity",
    agility: "Agility",
    reliability: "Reliability",
    traceability: "Traceability",
    navHome: "Home",
    navAbout: "About Us",
    navProducts: "Products",
    navSustainability: "Sustainability",
    navNews: "News",
    contactUs: "Contact Us",
    address: "Makassar Gateway, South Sulawesi",
    aboutTitle: "Bridging Sulawesi to the World",
    aboutSubtitle: "Context & Vision",
    aboutVision: "To be the leading digital bridge connecting Sulawesi's agricultural wealth with the global market through sustainable technology innovation.",
    aboutPoint1Title: "Volcanic Sulawesi Potential",
    aboutPoint1Text: "Rich soil properties yielding unique characteristics in spices and coffee.",
    aboutPoint2Title: "Sustainability & Traceability",
    aboutPoint2Text: "Organic Nano-Tech fertilizers ensure residue-free 2026-ready products.",
    aboutPoint3Title: "Digital Integration",
    aboutPoint3Text: "AI-powered supply chain management for 100% transparency.",
    aboutPoint4Title: "Farmer Ecosystem",
    aboutPoint4Text: "Empowering local farmers by cutting intermediaries and boosting technology.",
    aboutPoint5Title: "Strategic Gateway",
    aboutPoint5Text: "Makassar as the world-class hub for Eastern Indonesia's commodity standardization.",
    productTitle: "Product Portfolio",
    productSubtitle: "The Six Pillars",
    productDesc1: "Every product is treated with ",
    productDesc2: "Nano-Organic technology",
    productDesc3: " to preserve cellular integrity and maximize shelf-life for long-haul international logistics.",
    tagline: "The Golden Standard Of Tropical Harvest",
    hubBadge: "Makassar Global Hub",
    digitalNativeTitle: "Digital Native",
    digitalNativeSince: "Since May 2026",
    digitalNativeDesc: "No legacy bottlenecks. We are the first generation of exporters built from the ground up on AI and Nano-Technology systems.",
    galleryTitle: "Gallery",
    gallerySubtitle: "Harvest Highlights",
    newsTitle: "Latest Updates",
    newsSubtitle: "Splash News",
    newsDesc: "Fresh perspectives from the intersection of Sulawesi agriculture and global trade.",
    newsButton: "All News",
    sustainabilityMission: "Sustainability Mission",
    sustainabilityTitle: "The Green Protocol",
    sustainabilityDesc: "Promoting eco-friendly farming practices by replacing industrial chemicals with Nano-Organic solutions. We aren't just farming; we are protecting the Sulawesi ecosystem.",
    ethicalTitle: "Ethical",
    ethicalDesc: "Fair trade practices and direct-to-farm profit distribution models.",
    organicTitle: "Organic",
    organicDesc: "Eliminating chemical residues via advanced organic fertilizers.",
    faqTitle: "FAQ",
    faqSubtitle: "Your Questions",
    contactTitle: "Contact",
    contactSubtitle: "Global Partnership",
    contactDesc: "Based in the strategic port of Makassar, Celebes Indo Harvest is ready to fulfill your high-volume agricultural export needs.",
    formName: "Full Name",
    formNamePlaceholder: "Partner Name",
    formEmail: "Email",
    formEmailPlaceholder: "Email Address",
    formInquiry: "Inquiry Type",
    formMessage: "Message",
    formMessagePlaceholder: "Provide details about your import requirements...",
    formButton: "Initiate Connection",
    faqs: [
      { q: "Where are your main operations?", a: "Our headquarters and export hub is located in Makassar, South Sulawesi. Harvests occur in volcanic highlands across the province." },
      { q: "How is AI used in your exports?", a: "AI manages our supply chain, predicts harvest yields, and provides real-time traceability data for every shipment to international buyers." },
      { q: "What is Nano-Organic technology?", a: "A precision farming method using biological nano-scale particles to nourish plants and naturally preserve harvests without chemical additives." },
      { q: "Can I receive product samples?", a: "Yes, we provide curated sample sets for spices, coffee, and cacao for verified international wholesale partners." }
    ]
  },
  Indonesia: {
    heroTitle: "Masa Depan.",
    heroSubtitle1: "Menghubungkan",
    heroSubtitle2: "Sulawesi ke",
    heroDesc: "Jembatan digital terdepan yang menghubungkan kekayaan agrikultur Sulawesi ke pasar global melalui inovasi Teknologi Nano-Organik dan Manajemen AI.",
    exploreCatalog: "Jelajahi Katalog",
    learnMission: "Pelajari Misi Kami",
    coreValues: "Nilai Inti",
    sustainability: "Keberlanjutan",
    modernity: "Modernitas",
    agility: "Kelincahan",
    reliability: "Keandalan",
    traceability: "Keterlacakan",
    navHome: "Beranda",
    navAbout: "Tentang Kami",
    navProducts: "Produk",
    navSustainability: "Keberlanjutan",
    navNews: "Berita",
    contactUs: "Hubungi Kami",
    address: "Makassar Gateway, Sulawesi Selatan",
    aboutTitle: "Menghubungkan Sulawesi ke Dunia",
    aboutSubtitle: "Konteks & Visi",
    aboutVision: "Menjadi jembatan digital terkemuka yang menghubungkan kekayaan agrikultur Sulawesi dengan pasar global melalui inovasi teknologi berkelanjutan.",
    aboutPoint1Title: "Potensi Vulkanik Sulawesi",
    aboutPoint1Text: "Sifat tanah yang kaya menghasilkan karakteristik unik pada rempah-rempah dan kopi.",
    aboutPoint2Title: "Keberlanjutan & Keterlacakan",
    aboutPoint2Text: "Pupuk Nano-Teknologi Organik memastikan produk siap ekspor 2026 bebas residu.",
    aboutPoint3Title: "Integrasi Digital",
    aboutPoint3Text: "Manajemen rantai pasok bertenaga AI untuk transparansi 100%.",
    aboutPoint4Title: "Ekosistem Petani",
    aboutPoint4Text: "Memberdayakan petani lokal dengan memotong perantara dan meningkatkan teknologi.",
    aboutPoint5Title: "Gerbang Strategis",
    aboutPoint5Text: "Makassar sebagai pusat kelas dunia untuk standardisasi komoditas Indonesia Timur.",
    productTitle: "Portofolio Produk",
    productSubtitle: "Enam Pilar",
    productDesc1: "Setiap produk diolah dengan ",
    productDesc2: "teknologi Nano-Organik",
    productDesc3: " untuk menjaga integritas seluler dan memaksimalkan masa simpan untuk logistik internasional jarak jauh.",
    tagline: "Standar Emas Hasil Panen Tropis",
    hubBadge: "Pusat Global Makassar",
    digitalNativeTitle: "Asli Digital",
    digitalNativeSince: "Sejak Mei 2026",
    digitalNativeDesc: "Tanpa hambatan warisan. Kami adalah generasi eksportir pertama yang dibangun dari awal dengan sistem AI dan Nano-Teknologi.",
    galleryTitle: "Galeri",
    gallerySubtitle: "Sorotan Panen",
    newsTitle: "Pembaruan Terkini",
    newsSubtitle: "Berita Splash",
    newsDesc: "Perspektif segar dari persimpangan pertanian Sulawesi dan perdagangan global.",
    newsButton: "Semua Berita",
    sustainabilityMission: "Misi Keberlanjutan",
    sustainabilityTitle: "Protokol Hijau",
    sustainabilityDesc: "Mempromosikan praktik pertanian ramah lingkungan dengan mengganti bahan kimia industri dengan solusi Nano-Organik. Kami tidak hanya bertani; kami melindungi ekosistem Sulawesi.",
    ethicalTitle: "Etis",
    ethicalDesc: "Praktik perdagangan adil dan model distribusi keuntungan langsung ke petani.",
    organicTitle: "Organik",
    organicDesc: "Menghilangkan residu kimia melalui pupuk organik tingkat lanjut.",
    faqTitle: "FAQ",
    faqSubtitle: "Pertanyaan Anda",
    contactTitle: "Kontak",
    contactSubtitle: "Kemitraan Global",
    contactDesc: "Berbasis di pelabuhan strategis Makassar, Celebes Indo Harvest siap memenuhi kebutuhan ekspor pertanian bervolume tinggi Anda.",
    formName: "Nama Lengkap",
    formNamePlaceholder: "Nama Mitra",
    formEmail: "Email",
    formEmailPlaceholder: "Alamat Email",
    formInquiry: "Jenis Pertanyaan",
    formMessage: "Pesan",
    formMessagePlaceholder: "Berikan detail tentang persyaratan impor Anda...",
    formButton: "Inisiasi Koneksi",
    faqs: [
      { q: "Di mana operasional utama Anda?", a: "Kantor pusat dan hub ekspor kami berlokasi di Makassar, Sulawesi Selatan. Panen dilakukan di dataran tinggi vulkanik di seluruh provinsi." },
      { q: "Bagaimana AI digunakan dalam ekspor Anda?", a: "AI mengelola rantai pasokan kami, memprediksi hasil panen, dan menyediakan data keterlacakan real-time untuk setiap pengiriman ke pembeli internasional." },
      { q: "Apa itu teknologi Nano-Organik?", a: "Metode pertanian presisi menggunakan partikel skala nano biologis untuk menyehatkan tanaman dan mengawetkan hasil panen secara alami tanpa bahan tambahan kimia." },
      { q: "Bisakah saya menerima sampel produk?", a: "Ya, kami menyediakan set sampel pilihan untuk rempah-rempah, kopi, dan kakao untuk mitra grosir internasional yang terverifikasi." }
    ]
  },
  Arabic: {
    heroTitle: "المستقبل.",
    heroSubtitle1: "ربط",
    heroSubtitle2: "سولويسي بـ",
    heroDesc: "الجسر الرقمي الرائد الذي يربط ثروة سولويسي الزراعية بالسوق العالمية من خلال ابتكار تكنولوجيا النانو العضوية وإدارة الذكاء الاصطناعي.",
    exploreCatalog: "استكشاف الكتالوج",
    learnMission: "تعلم مهمتنا",
    coreValues: "القيم الأساسية",
    sustainability: "الاستدامة",
    modernity: "الحداثة",
    agility: "الرشاقة",
    reliability: "الموثوقية",
    traceability: "التتبع",
    navHome: "الصفحة الرئيسية",
    navAbout: "معلومات عنا",
    navProducts: "المنتجات",
    navSustainability: "الاستدامة",
    navNews: "أخبار",
    contactUs: "اتصل بنا",
    address: "بوابة ماكاسار، جنوب سولويسي",
    aboutTitle: "ربط سولويسي بالعالم",
    aboutSubtitle: "السياق والرؤية",
    aboutVision: "أن نكون الجسر الرقمي الرائد الذي يربط الثروة الزراعية في سولويسي بالسوق العالمية من خلال ابتكار تكنولوجيا مستدامة.",
    aboutPoint1Title: "إمكانات سولويسي البركانية",
    aboutPoint1Text: "خصائص التربة الغنية التي تنتج خصائص فريدة في التوابل والقهوة.",
    aboutPoint2Title: "الاستدامة والتتبع",
    aboutPoint2Text: "تضمن أسمدة النانو العضوية منتجات خالية من الرواسب وجاهزة لعام 2026.",
    aboutPoint3Title: "التكامل الرقمي",
    aboutPoint3Text: "إدارة سلسلة التوريد المدعومة بالذكاء الاصطناعي لشفافية بنسبة 100%.",
    aboutPoint4Title: "نظام المزارعين البيئي",
    aboutPoint4Text: "تمكين المزارعين المحليين من خلال إلغاء الوسطاء وتعزيز التكنولوجيا.",
    aboutPoint5Title: "البوابة الاستراتيجية",
    aboutPoint5Text: "ماكاسار كمركز عالمي لتوحيد السلع في شرق إندونيسيا.",
    productTitle: "محفظة المنتجات",
    productSubtitle: "الركائز الست",
    productDesc1: "يتم التعامل مع كل منتج بـ ",
    productDesc2: "تكنولوجيا النانو العضوية",
    productDesc3: " للحفاظ على التكامل الخلوي وزيادة العمر الافتراضي للخدمات اللوجستية الدولية طويلة المدى.",
    tagline: "المعيار الذهبي للحصاد الاستوائي",
    hubBadge: "مركز ماكاسار العالمي",
    digitalNativeTitle: "رقمي المنشأ",
    digitalNativeSince: "منذ مايو 2026",
    digitalNativeDesc: "لا توجد عقبات قديمة. نحن أول جيل من المصدرين تم بناؤه من الألف إلى الياء على أنظمة الذكاء الاصطناعي وتكنولوجيا النانو.",
    galleryTitle: "معرض الصور",
    gallerySubtitle: "يسلط الضوء على الحصاد",
    newsTitle: "أحدث التحديثات",
    newsSubtitle: "أخبار سريعة",
    newsDesc: "آفاق جديدة من تقاطع الزراعة في سولويسي والتجارة العالمية.",
    newsButton: "كل الأخبار",
    sustainabilityMission: "مهمة الاستدامة",
    sustainabilityTitle: "البروتوكول الأخضر",
    sustainabilityDesc: "تعزيز ممارسات الزراعة الصديقة للبيئة من خلال استبدال المواد الكيميائية الصناعية بحلول النانو العضوية. نحن لا نزرع فقط؛ نحن نحمي النظام البيئي في سولويسي.",
    ethicalTitle: "أخلاقي",
    ethicalDesc: "ممارسات التجارة العادلة ونماذج توزيع الأرباح المباشرة للمزارعين.",
    organicTitle: "عضوي",
    organicDesc: "القضاء على الرواسب الكيميائية من خلال الأسمدة العضوية المتقدمة.",
    faqTitle: "أسئلة مكررة",
    faqSubtitle: "أسئلتك",
    contactTitle: "اتصال",
    contactSubtitle: "شراكة عالمية",
    contactDesc: "يقع مقر شركة Celebes Indo Harvest في ميناء ماكاسار الاستراتيجي، وهي جاهزة لتلبية احتياجاتك من الصادرات الزراعية ذات الحجم الكبير.",
    formName: "الاسم الكامل",
    formNamePlaceholder: "اسم الشريك",
    formEmail: "البريد الإلكتروني",
    formEmailPlaceholder: "عنوان البريد الإلكتروني",
    formInquiry: "نوع الاستفسار",
    formMessage: "رسالة",
    formMessagePlaceholder: "قدم تفاصيل حول متطلبات الاستيراد الخاصة بك...",
    formButton: "بدء الاتصال",
    faqs: [
      { q: "أين تقع عملياتكم الرئيسية؟", a: "يقع مقرنا الرئيسي ومركز التصدير في ماكاسار، جنوب سولويسي. يتم الحصاد في المرتفعات البركانية عبر المقاطعة." },
      { q: "كيف يتم استخدام الذكاء الاصطناعي في صادراتكم؟", a: "يدير الذكاء الاصطناعي سلسلة التوريد لدينا، ويتنبأ بإنتاجية الحصاد، ويوفر بيانات تتبع في الوقت الفعلي لكل شحنة للمشترين الدوليين." },
      { q: "ما هي تكنولوجيا النانو العضوية؟", a: "طريقة زراعة دقيقة تستخدم جسيمات بيولوجية نانوية لتغذية النباتات وحفظ المحاصيل بشكل طبيعي دون إضافات كيميائية." },
      { q: "هل يمكنني الحصول على عينات من المنتجات؟", a: "نعم، نحن نقدم مجموعات عينات مختارة للتوابل والقهوة والكاكاو لشركاء الجملة الدوليين المعتمدين." }
    ]
  },
  Chinese: {
    heroTitle: "未来。",
    heroSubtitle1: "连接",
    heroSubtitle2: "苏拉威西与",
    heroDesc: "领先的数字桥梁，通过纳米有机技术创新和人工智能管理，将苏拉威西的农业财富与全球市场连接起来。",
    exploreCatalog: "探索目录",
    learnMission: "了解我们的使命",
    coreValues: "核心价值",
    sustainability: "可持续性",
    modernity: "现代性",
    agility: "灵活性",
    reliability: "可靠性",
    traceability: "可追溯性",
    navHome: "首页",
    navAbout: "关于我们",
    navProducts: "产品",
    navSustainability: "可持续性",
    navNews: "新闻",
    contactUs: "联系我们",
    address: "苏拉威西南部，望加锡门户",
    aboutTitle: "连接苏拉威西与世界",
    aboutSubtitle: "背景与愿景",
    aboutVision: "成为领先的数字桥梁，通过可持续技术创新，将苏拉威西的农业财富与全球市场连接起来。",
    aboutPoint1Title: "苏拉威西火山潜力",
    aboutPoint1Text: "肥沃的土壤特性使香料和咖啡具有独特的特性。",
    aboutPoint2Title: "可持续性与可追溯性",
    aboutPoint2Text: "纳米有机肥料确保 2026 年无残留的出口产品。",
    aboutPoint3Title: "数字化集成",
    aboutPoint3Text: "人工智能驱动的供应链管理，实现 100% 透明度。",
    aboutPoint4Title: "农民生态系统",
    aboutPoint4Text: "通过减少中间环节和提升技术，赋能当地农民。",
    aboutPoint5Title: "战略门户",
    aboutPoint5Text: "望加锡作为印度尼西亚东部商品标准化的世界级枢纽。",
    productTitle: "产品组合",
    productSubtitle: "六大支柱",
    productDesc1: "每种产品都经过 ",
    productDesc2: "纳米有机技术",
    productDesc3: " 处理，以保持细胞完整性并最大限度地延长长途国际物流的保质期。",
    tagline: "热带收获的黄金标准",
    hubBadge: "望加锡全球中心",
    digitalNativeTitle: "数字原生",
    digitalNativeSince: "自 2026 年 5 月起",
    digitalNativeDesc: "没有传统瓶颈。我们是第一代建立在人工智能和纳米技术系统之上的出口商。",
    galleryTitle: "画廊",
    gallerySubtitle: "收获亮点",
    newsTitle: "最新动态",
    newsSubtitle: "闪点新闻",
    newsDesc: "苏拉威西农业与全球贸易交汇点的新视角。",
    newsButton: "所有新闻",
    sustainabilityMission: "可持续发展使命",
    sustainabilityTitle: "绿色协议",
    sustainabilityDesc: "通过用纳米有机解决方案替代工业化学品，推广环保耕作实践。我们不仅仅是在耕作；我们正在保护苏拉威西的生态系统。",
    ethicalTitle: "道德",
    ethicalDesc: "公平贸易实践和直接面向农民的利润分配模式。",
    organicTitle: "有机",
    organicDesc: "通过先进的有机肥料消除化学残留。",
    faqTitle: "常见问题",
    faqSubtitle: "您的问题",
    contactTitle: "联系方式",
    contactSubtitle: "全球合作伙伴",
    contactDesc: "Celebes Indo Harvest 总部位于望加锡战略港口，随时准备满足您的大宗农产品出口需求。",
    formName: "全名",
    formNamePlaceholder: "合伙人姓名",
    formEmail: "电子邮件",
    formEmailPlaceholder: "电子邮件地址",
    formInquiry: "咨询类型",
    formMessage: "留言",
    formMessagePlaceholder: "提供有关您的进口要求的详细信息...",
    formButton: "发起连接",
    faqs: [
      { q: "你们的主要业务在哪里？", a: "我们的总部和出口枢纽位于南苏拉威西省的望加锡。收获发生在全省的火山高原上。" },
      { q: "人工智能在您的出口中是如何使用的？", a: "人工智能管理我们的供应链，预测收获产量，并为向国际买家运送的每一批货物提供实时追溯数据。" },
      { q: "什么是纳米有机技术？", a: "一种精确耕作方法，使用生物纳米级颗粒滋养植物并自然保存收获物，无需化学添加剂。" },
      { q: "我可以收到产品样品吗？", a: "是的，我们为经过验证的国际批发合作伙伴提供香料、咖啡和可可的精选样品集。" }
    ]
  }
};

// --- Components ---

const Navbar = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavLink[] = [
    { name: t.navHome, href: '#home', id: 'Home' },
    { name: t.navAbout, href: '#about', id: 'About Us' },
    { name: t.coreValues, href: '#values', id: 'Core Values' },
    { name: t.navProducts, href: '#products', id: 'Products' },
    { name: 'Gallery', href: '#gallery', id: 'Gallery' },
    { name: t.navNews, href: '#news', id: 'News' },
    { name: t.navSustainability, href: '#sustainability', id: 'Sustainability' },
    { name: 'FAQ', href: '#faq', id: 'FAQ' },
    { name: t.contactUs, href: '#contact', id: 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass-dark shadow-2xl' : 'py-6 bg-white/5 backdrop-blur-xl border-b border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-14 h-14 relative flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
            <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <img 
              src="https://celebesindoharvest.com/wp-content/uploads/2026/05/cropped-cropped-cropped-fix-logo.png" 
              alt="Celebes Indo Harvest Logo" 
              className="w-full h-full object-contain relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none uppercase text-white font-display">Celebes Indo Harvest</h1>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold mt-1.5 opacity-95">{t.tagline}</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            {navLinks.filter(l => ['Home', 'About Us', 'Products', 'Sustainability', 'News'].includes(l.id || l.name)).map((link) => (
              <a 
                key={link.id} 
                href={link.href} 
                className="hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
          <a href="#contact" className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[11px] font-bold uppercase tracking-widest hover:bg-[#C5A028] transition-all border border-[#FACC15]/30 text-stone-950 shadow-xl shadow-[#D4AF37]/20">
            {t.contactUs}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white p-2 glass rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:hidden fixed inset-0 top-0 h-screen bg-stone-900 z-50 p-8 flex flex-col pt-24"
        >
          <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-6 p-2 glass rounded-lg text-white">
            <X size={24} />
          </button>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-display font-semibold text-white border-b border-white/5 pb-4"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-12">
            <p className="text-stone-500 text-xs uppercase tracking-widest mb-4">Connect with us</p>
            <div className="flex gap-4">
               <Instagram className="text-stone-400" />
               <Linkedin className="text-stone-400" />
               <Facebook className="text-stone-400" />
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat blur-[1px] transform scale-105"
        style={{ 
          backgroundImage: 'url("https://celebesindoharvest.com/wp-content/uploads/2026/05/backgroundcih-webp-scaled.webp")',
          opacity: 0.5
        }}
      >
        <div className="absolute inset-0 bg-stone-950/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-transparent to-stone-900/90" />
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-3 px-5 py-2 glass rounded-full mb-10 border border-emerald-500/30 backdrop-blur-3xl"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D4AF37]">Makassar Global Hub • The Golden Standard Of Tropical Harvest</span>
          </motion.div>
          
          <h1 className="text-6xl md:text-[8rem] font-serif font-light text-white mb-8 leading-[0.95] tracking-tighter">
            <span className="italic text-emerald-300">{t.heroSubtitle1}</span> <br />
            {t.heroSubtitle2} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-200 to-amber-200">
              {t.heroTitle}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-stone-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light font-sans opacity-80">
            {t.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center mt-8">
            <a href="#products" className="group px-10 py-5 bg-[#D4AF37] hover:bg-[#C5A028] text-stone-950 rounded-full font-bold transition-all shadow-2xl shadow-[#D4AF37]/30 flex items-center justify-center gap-3 border border-[#FACC15]/30">
              {t.exploreCatalog} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#about" className="px-10 py-5 glass hover:bg-white/10 text-white rounded-full font-bold transition-all border border-white/20 backdrop-blur-2xl">
              {t.learnMission}
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-stone-900 to-transparent">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12 lg:gap-24 opacity-40">
            {['Spices', 'Coffee', 'Coconut', 'Cacao', 'Banana Leaf'].map(cat => (
              <span key={cat} className="text-[10px] font-bold uppercase tracking-[0.4em] text-white whitespace-nowrap">{cat}</span>
            ))}
        </div>
      </div>
    </section>
  );
};

const About = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const points = [
    { title: t.aboutPoint1Title, text: t.aboutPoint1Text, icon: <MapPin /> },
    { title: t.aboutPoint2Title, text: t.aboutPoint2Text, icon: <ShieldCheck /> },
    { title: t.aboutPoint3Title, text: t.aboutPoint3Text, icon: <Cpu /> },
    { title: t.aboutPoint4Title, text: t.aboutPoint4Text, icon: <Users /> },
    { title: t.aboutPoint5Title, text: t.aboutPoint5Text, icon: <Globe2 /> }
  ];

  return (
    <section id="about" className="section-padding bg-stone-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
               <div className="h-0.5 w-12 bg-emerald-500" />
               <h2 className="text-emerald-500 font-bold uppercase tracking-[0.4em] text-[10px]">{t.aboutSubtitle}</h2>
            </div>
            <h3 className="text-5xl md:text-7xl font-serif font-light text-white mb-10 leading-[1.1] tracking-tight">
              {t.aboutTitle.split('Sulawesi')[0]}<span className="italic text-emerald-300">Sulawesi</span> {t.aboutTitle.split('Sulawesi')[1]}
            </h3>
            
            <div className="glass p-8 rounded-3xl mb-12 border-l-4 border-l-emerald-500">
               <p className="text-emerald-100 text-xl font-light leading-relaxed italic">
                "{t.aboutVision}"
              </p>
            </div>

            <div className="space-y-10">
              {points.map((point, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-14 h-14 flex-shrink-0 glass rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 transition-all duration-500 group-hover:scale-110 shadow-lg">
                    <div className="text-emerald-400 group-hover:text-white transition-colors">
                      {point.icon}
                    </div>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-white font-bold text-lg mb-2">{point.title}</h4>
                    <p className="text-stone-400 text-sm leading-relaxed max-w-sm">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="sticky top-32">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1540339832862-474029a39008?auto=format&fit=crop&q=80&w=1000" 
                  alt="Harvest" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-10 -left-10 glass p-10 rounded-[2.5rem] border-emerald-500/30 max-w-[320px] backdrop-blur-2xl shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-emerald-500/20 rounded-2xl">
                    <Zap className="text-emerald-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-white text-sm uppercase tracking-widest">{t.digitalNativeTitle}</span>
                    <span className="text-stone-400 text-[10px]">{t.digitalNativeSince}</span>
                  </div>
                </div>
                <p className="text-stone-300 text-xs leading-relaxed font-light">
                  {t.digitalNativeDesc}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SmartValues = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const values: Value[] = [
    { name: t.sustainability, title: t.sustainability, desc: 'Regenerative farming focusing on environmental preservation.', icon: <Leaf size={32} /> },
    { name: t.modernity, title: t.modernity, desc: 'Precision agriculture using AI and Nano-Organic innovation.', icon: <Cpu size={32} /> },
    { name: t.agility, title: t.agility, desc: 'Rapid adaptation to shifting global demand and quality trends.', icon: <Zap size={32} /> },
    { name: t.reliability, title: t.reliability, desc: 'Your trusted partner for consistent, high-grade commodity flow.', icon: <ShieldCheck size={32} /> },
    { name: t.traceability, title: t.traceability, desc: 'Transparent data lifecycle from farm to table for global trust.', icon: <Search size={32} /> }
  ];

  return (
    <section id="values" className="section-padding bg-stone-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0,transparent_70%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-emerald-500 font-bold uppercase tracking-[0.5em] text-[10px] mb-6"
          >
            The SMART Ethos
          </motion.h2>
          <h3 className="text-5xl md:text-7xl font-serif font-light text-white mb-8 tracking-tighter">Our <span className="italic text-emerald-300">Core</span> Principles</h3>
          <p className="text-stone-400 max-w-xl mx-auto font-light text-lg">Every action we take is guided by a specific set of future-ready values.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {values.map((v, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -15 }}
              className="glass p-10 rounded-[3rem] border-white/5 hover:border-emerald-500/20 transition-all duration-500 group text-center"
            >
              <div className="w-20 h-20 bg-stone-900 rounded-[2rem] flex items-center justify-center mb-8 mx-auto shadow-2xl group-hover:bg-emerald-600 group-hover:scale-110 transition-all duration-500">
                <div className="text-emerald-500 group-hover:text-white transition-colors">
                  {v.icon}
                </div>
              </div>
              <h4 className="text-white text-xl font-bold mb-1">{v.name}</h4>
              <p className="text-emerald-500 text-[9px] font-bold uppercase tracking-[0.3em] mb-6">{v.title}</p>
              <p className="text-stone-400 text-sm leading-relaxed font-light">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCatalog = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const products: Product[] = [
    { title: 'Global Spices', list: 'Ginger, Pepper, Clove, Cinnamon, Nutmeg, Turmeric', img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800' },
    { title: 'Premium Coffee', list: 'Sulawesi Arabica, Robusta & Coffee Wood Logs', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800' },
    { title: 'Cacao Selection', list: 'High-quality Fermented Cacao Beans', img: 'https://images.unsplash.com/photo-1542840410-3092f99611a3?auto=format&fit=crop&q=80&w=800' },
    { title: 'Coconut Series', list: 'Whole Coconuts, Fibers, Arang VCO, Pure Oil', img: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&q=80&w=800' },
    { title: 'Banana Leaves', list: 'Nano-Organic export quality fresh leaf sheets', img: 'https://images.unsplash.com/photo-1610832309324-41d99dca2826?auto=format&fit=crop&q=80&w=800' },
    { title: 'Exotic Fruit', list: 'Curated selection of seasonal Sulawesi specialties', img: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <section id="products" className="section-padding bg-stone-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-emerald-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">{t.productTitle}</h2>
            <h3 className="text-5xl md:text-[5rem] font-serif font-light text-white leading-tight tracking-tighter">
              {lang === 'Chinese' ? t.productSubtitle : (
                <>
                  {t.productSubtitle.split(' ')[0]} <span className="italic text-emerald-300">{t.productSubtitle.split(' ')[1]}</span>
                </>
              )}
            </h3>
          </div>
          <div className="glass p-8 rounded-3xl max-w-sm border-white/5">
             <p className="text-stone-400 text-sm leading-relaxed">
               {t.productDesc1}<span className="text-emerald-400">{t.productDesc2}</span>{t.productDesc3}
             </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-8 relative glass p-2 border-white/5">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover rounded-[2rem] group-hover:scale-110 transition-transform duration-1000 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-10 flex flex-col justify-end">
                   <p className="text-white font-bold text-lg mb-2">Request Specification</p>
                   <p className="text-stone-400 text-xs">Full COA and organic certificates available upon request.</p>
                </div>
              </div>
              <div className="px-4">
                <h4 className="text-white text-3xl font-display font-bold mb-4 group-hover:text-emerald-400 transition-colors">{p.title}</h4>
                <div className="flex flex-wrap gap-2">
                   {p.list.split(', ').map(tag => (
                     <span key={tag} className="px-3 py-1 bg-stone-800 rounded-full text-[10px] font-bold text-stone-500 uppercase tracking-widest">{tag}</span>
                   ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryGrid = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const images = [
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1495480137269-ff29bd0a695c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <section id="gallery" className="section-padding bg-stone-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-emerald-500 font-bold uppercase tracking-[0.5em] text-[10px] mb-6">{t.galleryTitle}</h2>
          <h3 className="text-6xl font-serif font-light text-white tracking-tighter">{t.gallerySubtitle.split(' ')[0]} <span className="italic text-emerald-300">{t.gallerySubtitle.split(' ')[1]}</span></h3>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="break-inside-avoid rounded-[2.5rem] overflow-hidden glass p-2 border-white/5 group bg-stone-900/40"
            >
              <img src={img} alt="Nature" className="w-full h-auto object-cover rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-[1.02]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const NewsArticles = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const articles: Article[] = [
    { date: 'May 14, 2026', title: 'Celebes Indo Harvest Opens Makassar Hub', excerpt: 'Strategic expansion into East Indonesia export corridors with full AI logistics suite integration.' },
    { date: 'June 05, 2026', title: 'Nano-Tech Preservation Breakthrough', excerpt: 'New organic preservation methods allow banana leaves to survive 30-day global transit cycles.' },
    { date: 'July 12, 2026', title: 'AI Traceability Portal for Buyers', excerpt: 'International partners can now monitor farm-level data and export certificates in real-time.' }
  ];

  return (
    <section id="news" className="section-padding bg-stone-900 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-emerald-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">{t.newsTitle}</h2>
            <h3 className="text-5xl font-serif font-light text-white mb-8 tracking-tighter">{t.newsSubtitle.split(' ')[0]} <br /><span className="italic text-emerald-300">{t.newsSubtitle.split(' ')[1]}</span></h3>
            <p className="text-stone-400 font-light mb-10">{t.newsDesc}</p>
            <button className="flex items-center gap-3 text-emerald-400 group font-bold font-sans uppercase text-[10px] tracking-widest">
               {t.newsButton} <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="lg:col-span-3 grid md:grid-cols-3 gap-12">
            {articles.map((a, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="flex flex-col group p-8 glass rounded-[2.5rem] border-white/5"
              >
                <div className="flex items-center gap-2 mb-6">
                   <div className="w-1 h-4 bg-emerald-500 rounded-full" />
                   <span className="text-emerald-400/60 font-medium text-xs tracking-widest">{a.date}</span>
                </div>
                <h4 className="text-white text-2xl font-bold mb-6 group-hover:text-emerald-400 transition-colors leading-tight">{a.title}</h4>
                <p className="text-stone-400 text-sm leading-relaxed font-light mb-auto">{a.excerpt}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SustainabilitySection = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  return (
    <section id="sustainability" className="section-padding bg-stone-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="glass-green rounded-[4rem] p-12 lg:p-24 border-emerald-500/20 backdrop-blur-3xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] rounded-full -mr-96 -mt-96" />
          
          <div className="grid lg:grid-cols-2 gap-24 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-emerald-600 rounded-full mb-8 shadow-xl shadow-emerald-500/20">
                <Leaf size={18} className="text-white" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">{t.sustainabilityMission}</span>
              </div>
              <h3 className="text-6xl md:text-8xl font-serif font-light text-white mb-10 tracking-tighter leading-none">{t.sustainabilityTitle.split(' ')[0]} <span className="italic text-emerald-300">{t.sustainabilityTitle.split(' ')[1]} {t.sustainabilityTitle.split(' ')[2]}</span></h3>
              <p className="text-emerald-50 text-xl font-light mb-12 leading-relaxed opacity-80">
                {t.sustainabilityDesc.split('Nano-Organic solutions')[0]}<span className="text-emerald-400 font-bold border-b-2 border-emerald-500 pb-1">Nano-Organic solutions</span>{t.sustainabilityDesc.split('Nano-Organic solutions')[1]}
              </p>

              <div className="grid sm:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                     <CheckCircle2 className="text-emerald-400" size={24} />
                     <span className="text-4xl font-display font-bold text-white">{t.ethicalTitle}</span>
                  </div>
                  <p className="text-stone-400 text-sm font-light">{t.ethicalDesc}</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                     <CheckCircle2 className="text-emerald-400" size={24} />
                     <span className="text-4xl font-display font-bold text-white">{t.organicTitle}</span>
                  </div>
                  <p className="text-stone-400 text-sm font-light">{t.organicDesc}</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square glass rounded-[4rem] overflow-hidden p-4 border-white/10 group">
                 <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000" alt="Greenery" className="w-full h-full object-cover rounded-[3rem] group-hover:scale-105 transition-transform duration-1000" />
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-24 h-24 bg-emerald-500/90 rounded-full flex items-center justify-center animate-pulse backdrop-blur-md">
                       <Sprout className="text-white" size={40} />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  const faqs = t.faqs;

  return (
    <section id="faq" className="section-padding bg-stone-900">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-24">
          <h2 className="text-emerald-500 font-bold uppercase tracking-[0.5em] text-[10px] mb-6">{t.faqTitle}</h2>
          <h3 className="text-6xl font-serif font-light text-white tracking-tighter">{t.faqSubtitle.split(' ')[0]} <span className="italic text-emerald-300">{t.faqSubtitle.split(' ')[1]}</span></h3>
        </div>

        <div className="grid gap-6">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[3rem] border-white/5 hover:border-emerald-500/20 transition-all duration-500"
            >
              <div className="flex gap-8">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <HelpCircle size={24} />
                </div>
                <div>
                   <h4 className="text-white text-xl font-bold mb-4">{faq.q}</h4>
                   <p className="text-stone-400 text-sm leading-relaxed font-light">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = ({ lang }: { lang: keyof typeof translations }) => {
  const t = translations[lang];
  return (
    <section id="contact" className="section-padding bg-stone-950 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-32 items-center">
          <div>
            <h2 className="text-emerald-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">{t.contactTitle}</h2>
            <h3 className="text-6xl md:text-[6rem] font-serif font-light text-white mb-10 leading-none tracking-tighter">{t.contactSubtitle.split(' ')[0]} <br /><span className="italic text-emerald-300">{t.contactSubtitle.split(' ')[1]}</span></h3>
            <p className="text-stone-400 text-lg font-light mb-16 leading-relaxed">
              {t.contactDesc}
            </p>

            <div className="space-y-12">
              <div className="flex items-center gap-8 group">
                <div className="w-16 h-16 bg-stone-900 rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:bg-emerald-600 transition-all duration-500">
                  <Mail className="text-emerald-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest mb-1">Inquiries</p>
                  <p className="text-white font-bold text-lg">export@celebesindoharvest.com</p>
                </div>
              </div>
              <div className="flex items-center gap-8 group">
                <div className="w-16 h-16 bg-stone-900 rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:bg-emerald-600 transition-all duration-500">
                  <Phone className="text-emerald-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest mb-1">Logistics / WA</p>
                  <p className="text-white font-bold text-lg">0812-4258-492</p>
                </div>
              </div>
              <div className="flex items-center gap-8 group">
                <div className="w-16 h-16 bg-stone-900 rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:bg-emerald-600 transition-all duration-500">
                  <MapPin className="text-emerald-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest mb-1">Regional Hub</p>
                  <p className="text-white font-bold text-lg">{t.address}</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass p-12 lg:p-16 rounded-[4rem] border-white/5 relative bg-stone-900/40"
          >
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-stone-500 tracking-widest ml-4">{t.formName}</label>
                    <input type="text" className="w-full bg-stone-800/50 border border-white/5 rounded-3xl px-8 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all font-light" placeholder={t.formNamePlaceholder} />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-stone-500 tracking-widest ml-4">{t.formEmail}</label>
                    <input type="email" className="w-full bg-stone-800/50 border border-white/5 rounded-3xl px-8 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all font-light" placeholder={t.formEmailPlaceholder} />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-bold uppercase text-stone-500 tracking-widest ml-4">{t.formInquiry}</label>
                 <select className="w-full bg-stone-800/50 border border-white/5 rounded-3xl px-8 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all font-light appearance-none">
                    <option>Bulk Spices Selection</option>
                    <option>Coffee/Cacao Volume Contract</option>
                    <option>Export Distribution Inquiry</option>
                    <option>Supply Chain Sustainability</option>
                 </select>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-bold uppercase text-stone-500 tracking-widest ml-4">{t.formMessage}</label>
                 <textarea rows={4} className="w-full bg-stone-800/50 border border-white/5 rounded-3xl px-8 py-5 text-white focus:outline-none focus:border-emerald-500 transition-all font-light resize-none" placeholder={t.formMessagePlaceholder} />
              </div>
              <button 
                type="button"
                onClick={() => window.open('https://wa.me/628124258492', '_blank')}
                className="w-full py-6 bg-[#D4AF37] hover:bg-[#C5A028] text-stone-950 rounded-full font-bold transition-all shadow-2xl shadow-[#D4AF37]/30 uppercase tracking-[0.2em] text-xs"
              >
                 {t.formButton}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang, setLang }: { lang: keyof typeof translations, setLang: (l: keyof typeof translations) => void }) => {
  const t = translations[lang];
  const languages = [
    { code: 'English' as const, label: 'English' },
    { code: 'Indonesia' as const, label: 'Indonesia' },
    { code: 'Arabic' as const, label: 'العربية' },
    { code: 'Chinese' as const, label: '中文' }
  ];

  return (
    <footer className="bg-white/5 backdrop-blur-3xl border-t border-white/10 section-padding">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 relative">
            <img 
              src="https://celebesindoharvest.com/wp-content/uploads/2026/05/cropped-cropped-cropped-fix-logo.png" 
              alt="CIH Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-left">
            <h4 className="text-white font-bold text-lg leading-tight">Celebes Indo Harvest</h4>
            <p className="text-[#D4AF37] text-[9px] uppercase tracking-widest font-bold">The Golden Standard of Tropical Harvest</p>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-12 text-[11px] font-bold tracking-[0.2em] uppercase text-stone-200">
          <span className="text-white/60">{t.coreValues}</span>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span> {t.sustainability}
            </div>
            <div className="flex items-center gap-2 text-stone-100">
              <span className="w-2 h-2 rounded-full bg-stone-300"></span> {t.modernity}
            </div>
            <div className="flex items-center gap-2 text-stone-100">
              <span className="w-2 h-2 rounded-full bg-stone-300"></span> {t.agility}
            </div>
            <div className="flex items-center gap-2 text-stone-100">
              <span className="w-2 h-2 rounded-full bg-stone-300"></span> {t.reliability}
            </div>
            <div className="flex items-center gap-2 text-stone-100">
              <span className="w-2 h-2 rounded-full bg-stone-300"></span> {t.traceability}
            </div>
          </div>
        </div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-4 py-3 px-6 rounded-full bg-white/10 border border-white/20 group cursor-pointer hover:bg-white/20 transition-all shadow-xl"
        >
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase text-[#D4AF37] font-black tracking-widest">Splash News</span>
            <span className="text-[9px] text-stone-200">Makassar Hub Expansion 2026</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center group-hover:rotate-[-45deg] transition-transform shadow-lg shadow-emerald-500/20">
            <ArrowRight size={18} className="text-white" />
          </div>
        </motion.div>
      </div>
      
      <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/70 font-medium">© 2026 Celebes Indo Harvest • Sulawesi Export Excellence</p>
        
        <div className="flex flex-wrap gap-8 items-center justify-center">
          <div className="flex gap-4 items-center text-[10px] uppercase tracking-widest text-white/60 border-r border-white/20 pr-8">
            {languages.map((l) => (
              <button 
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`transition-all duration-300 pb-0.5 border-b-2 hover:text-white ${lang === l.code ? 'text-emerald-400 border-emerald-400 font-bold' : 'text-stone-400 border-transparent'}`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <div className="flex gap-8">
            {[
              { icon: <Instagram size={18} />, label: 'Instagram' },
              { icon: <Linkedin size={18} />, label: 'Linkedin' },
              { icon: <Facebook size={18} />, label: 'Facebook' }
            ].map(social => (
              <a key={social.label} href="#" className="text-white/60 hover:text-[#D4AF37] transition-all transform hover:scale-110" title={social.label}>
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [lang, setLang] = useState<keyof typeof translations>('English');

  return (
    <div className="selection:bg-emerald-500 selection:text-white text-stone-200 relative min-h-screen overflow-x-hidden">
      {/* Background blobs for Atmospheric Theme */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] bg-emerald-400 pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] bg-amber-600 pointer-events-none z-0" />
      
      <div className="relative z-10 font-sans">
        <Navbar lang={lang} />
        <Hero lang={lang} />
        <About lang={lang} />
        <SmartValues lang={lang} />
        <ProductCatalog lang={lang} />
        <GalleryGrid lang={lang} />
        <NewsArticles lang={lang} />
        <SustainabilitySection lang={lang} />
        <FAQSection lang={lang} />
        <ContactForm lang={lang} />
        <Footer lang={lang} setLang={setLang} />
      </div>
    </div>
  );
}
