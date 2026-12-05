let lenisInstance = null;
let currentLanguage = 'en';
let currentModalProjectId = null;

// projects data
const projectsData = {
    spot2tube: {
        title: "Spot2TubeSync",
        badgeEN: "SaaS Platform · Microservices Architecture",
        badgeTR: "SaaS Platformu · Mikroservis Mimarisi",
        descriptionEN: "A high performance, robust quota compliant SaaS utility engineered to automate large playlist migrations directly from Spotify to YouTube Music. Developed with an explicitly decoupled architecture using Next.js 15, Python 3.12+ FastAPI, Supabase PostgreSQL, and a PostgreSQL native message queue to ensure asynchronous, non blocking transfer operations with live WebSocket status telemetry.",
        descriptionTR: "Spotify çalma listelerini doğrudan YouTube Music platformuna aktaran, kota korumalı ve kararlı SaaS platformu. Next.js 15, Python 3.12+ FastAPI, Supabase PostgreSQL ve Postgres yerel mesaj kuyruğu ile inşa edilen ayrık mimarisi sayesinde aktarım işlemlerini asenkron yürütür ve canlı WebSocket telemetrisi sağlar.",
        architectureEN: [
            "Decoupled frontend built with Next.js App Router, TypeScript, and Tailwind CSS deployed on Vercel.",
            "Stateless REST API powered by Python 3.12+, FastAPI, and Pydantic v2 hosted on Render.",
            "Autonomous background worker consumer loop polling PGMQ for non blocking task processing.",
            "Supabase PostgreSQL with Row Level Security and Supabase Realtime WebSockets for live progress bars.",
            "Dual boundary authentication: multi provider OAuth PKCE for Spotify and Google YouTube secured via Auth.js v5.",
            "Intelligent song matching utilizing ytmusicapi and built in exponential backoff quota rate limiting."
        ],
        architectureTR: [
            "Vercel üzerinde barındırılan Next.js App Router, TypeScript ve Tailwind CSS ile geliştirilmiş ayrık ön yüz.",
            "Render üzerinde çalışan, iş mantığını ve doğrulamayı yöneten durumsuz Python 3.12+ FastAPI REST API.",
            "Dayanıklı çalma listesi senkronizasyon işlerini yürüten Postgres yerel PGMQ arka plan işçi tüketim döngüsü.",
            "Satır Düzeyi Güvenlik ve canlı ilerleme çubuğu için Supabase Realtime WebSockets bağlantısı.",
            "Auth.js v5 ile korunan çok sağlayıcılı OAuth PKCE kimlik doğrulama mimarisi.",
            "ytmusicapi ve dahili üstel geri çekilme algoritması ile platformlar arası akıllı parça eşleştirme."
        ],
        tagsEN: [
            "Next.js 15",
            "Python 3.12+",
            "FastAPI",
            "Pydantic v2",
            "Supabase",
            "PostgreSQL RLS",
            "PGMQ",
            "Docker",
            "Auth.js v5",
            "Tailwind CSS",
            "WebSockets"
        ],
        tagsTR: [
            "Next.js 15",
            "Python 3.12+",
            "FastAPI",
            "Pydantic v2",
            "Supabase",
            "PostgreSQL RLS",
            "PGMQ",
            "Docker",
            "Auth.js v5",
            "Tailwind CSS",
            "WebSockets"
        ],
        Images: [
            "assets/spot2tube.png"
        ],
        alt: "Spot2TubeSync Production Dashboard and Transfer Flow",
        link: "https://github.com/Bahabie/spot2tube"
    },
    "ironos-unity-ui-toolkit": {
        title: "ironos-unity-ui-toolkit",
        badgeEN: "Game / UI Systems · Passive View MVP",
        badgeTR: "Oyun ve Arayüz Sistemleri · Passive View MVP",
        descriptionEN: "A diegetic in-game desktop operating system showcase built in C# with Unity 6 UI Toolkit (URP). Engineered around a strict Passive View MVP architecture and Zero-GC runtime formatters to keep presentation decoupled from state logic without per-frame heap allocations.",
        descriptionTR: "Unity 6 UI Toolkit (URP) ve C# ile geliştirilmiş oyun içi diegetik masaüstü işletim sistemi vitrini. Sunum katmanını uygulama mantığından ayıran Passive View MVP mimarisi ve çalışma zamanında yığın bellek ayırmayan Zero-GC biçimlendiriciler üzerine kurgulanmıştır.",
        architectureEN: [
            "Diegetic in-game desktop OS interface authored with Unity 6 UI Toolkit on the Universal Render Pipeline (URP).",
            "Passive View MVP architecture strictly decoupling UI Toolkit view bindings from C# presenter and state logic.",
            "Zero-GC runtime formatters engineered to update dynamic desktop and telemetry strings without heap allocations.",
            "Modular UI Toolkit layout and stylesheet structure supporting clean, maintainable diegetic window compositions.",
            "Pure C# architectural boundaries designed for predictable runtime performance and straightforward verification."
        ],
        architectureTR: [
            "Universal Render Pipeline (URP) üzerinde Unity 6 UI Toolkit ile geliştirilmiş oyun içi diegetik masaüstü işletim sistemi arayüzü.",
            "UI Toolkit görünüm katmanını C# sunucu ve durum mantığından kesin sınırlarla ayıran Passive View MVP mimarisi.",
            "Dinamik arayüz ve sistem metinlerini yığın bellek ayırmadan güncelleyen Zero-GC çalışma zamanı biçimlendiricileri.",
            "Temiz ve sürdürülebilir diegetik pencere bileşenleri için modüler UI Toolkit yerleşim ve stil yapısı.",
            "Öngörülebilir çalışma zamanı performansı ve doğrulanabilirlik odaklı saf C# mimari katmanları."
        ],
        tagsEN: [
            "Unity 6",
            "UI Toolkit",
            "URP",
            "C#",
            "Passive View MVP",
            "Zero-GC"
        ],
        tagsTR: [
            "Unity 6",
            "UI Toolkit",
            "URP",
            "C#",
            "Passive View MVP",
            "Zero-GC"
        ],
        Images: [],
        previewType: "ironos",
        previewHeaderEN: "DIEGETIC DESKTOP OS · URP",
        previewHeaderTR: "DİEGETİK MASAÜSTÜ OS · URP",
        previewFooterEN: "Unity 6 · C# · Passive View MVP · Zero-GC",
        previewFooterTR: "Unity 6 · C# · Passive View MVP · Zero-GC",
        alt: "ironos-unity-ui-toolkit Passive View MVP Architecture Diagram",
        link: "https://github.com/Bahabie/ironos-unity-ui-toolkit"
    },
    "stm32-fire-alarm-system": {
        title: "stm32-fire-alarm-system",
        badgeEN: "Embedded Systems · STM32F4 Firmware",
        badgeTR: "Gömülü Sistemler · STM32F4 Donanım Yazılımı",
        descriptionEN: "A deterministic fire detection system written in Embedded C11, separating a hardware-independent Finite State Machine core from the STM32F4 HAL firmware layer. Includes a host-side simulator, automated unit tests, and a CI pipeline for hardware-free verification.",
        descriptionTR: "Donanımdan bağımsız Sonlu Durum Makinesi (FSM) çekirdeğini STM32F4 HAL donanım yazılımı katmanından ayıran, Gömülü C11 ile geliştirilmiş kararlı yangın algılama sistemi. Fiziksel donanım gerektirmeden doğrulama için host simülatörü, birim testleri ve CI hattı içerir.",
        architectureEN: [
            "Hardware-independent C11 Finite State Machine (FSM) core encapsulating deterministic fire detection state transitions.",
            "STM32F4 HAL firmware layer isolating target microcontroller peripheral interactions from core application logic.",
            "Host-side simulator enabling rapid, repeatable verification of alarm scenarios without physical target hardware.",
            "Automated unit test suite validating FSM state behavior, boundary conditions, and fault-handling transitions.",
            "Continuous Integration (CI) pipeline automating host builds and unit test execution on every commit."
        ],
        architectureTR: [
            "Kararlı yangın algılama durum geçişlerini kapsayan donanımdan bağımsız C11 Sonlu Durum Makinesi (FSM) çekirdeği.",
            "Hedef mikrodenetleyici çevre birimi etkileşimlerini çekirdek uygulama mantığından ayıran STM32F4 HAL katmanı.",
            "Fiziksel donanım gerektirmeden alarm senaryolarının hızlı ve tekrarlanabilir doğrulanmasını sağlayan host simülatörü.",
            "FSM durum davranışlarını, sınır koşullarını ve hata geçişlerini doğrulayan otomatik birim test paketi.",
            "Her değişiklikte host derlemelerini ve birim testlerini otomatik çalıştıran Sürekli Entegrasyon (CI) hattı."
        ],
        tagsEN: [
            "C11",
            "Embedded C",
            "STM32F4",
            "HAL",
            "FSM",
            "Host Simulator",
            "Unit Testing",
            "CI"
        ],
        tagsTR: [
            "C11",
            "Gömülü C",
            "STM32F4",
            "HAL",
            "FSM",
            "Host Simülatörü",
            "Birim Testi",
            "CI"
        ],
        Images: [],
        previewType: "stm32",
        previewHeaderEN: "EMBEDDED C11 · FSM ARCHITECTURE",
        previewHeaderTR: "GÖMÜLÜ C11 · FSM MİMARİSİ",
        previewFooterEN: "STM32F4 HAL · Host Simulator · CI",
        previewFooterTR: "STM32F4 HAL · Host Simülatörü · CI",
        alt: "stm32-fire-alarm-system C11 FSM and STM32F4 HAL Architecture Diagram",
        link: "https://github.com/Bahabie/stm32-fire-alarm-system"
    },
    portfolio: {
        title: "alibahayorgancioglu.com",
        badgeEN: "Personal Portfolio · Clean Vanilla Architecture",
        badgeTR: "Kişisel Portfolyo · Saf Web Mimarisi",
        descriptionEN: "An editorial dark themed personal portfolio designed to showcase production software engineering projects. Built with zero runtime UI frameworks, featuring custom Lenis smooth scroll orchestration, noise grain shaders, modal state isolation, and responsive accessibility.",
        descriptionTR: "Üretim düzeyindeki yazılım projelerini sergilemek için tasarlanmış lüks editoryal karanlık temalı kişisel portfolyo. Harici arayüz kütüphanesi olmadan saf mimariyle geliştirilmiş olup akıcı Lenis kaydırma, noise görsel katmanı, modal durum izolasyonu ve duyarlı erişilebilirlik sunar.",
        architectureEN: [
            "Engineered with semantic HTML5, modern vanilla CSS tokens, and pure ES6+ JavaScript without runtime dependencies.",
            "Integrated Lenis smooth scrolling with custom animation curves and modal scroll lock orchestration.",
            "Dynamic client side localization engine supporting seamless instant toggling between English and Turkish.",
            "Responsive two column editorial grid layout optimized for fluid hierarchy on desktop and mobile viewports.",
            "Fine tuned SVG grain noise overlays and glassmorphism backdrop filters for a luxury dark aesthetic."
        ],
        architectureTR: [
            "Çalışma zamanı bağımlılığı olmadan semantik HTML5, modern CSS değişkenleri ve saf ES6+ JavaScript ile geliştirildi.",
            "Özel animasyon eğrileri ve modal kaydırma kilitleme koordinasyonuna sahip Lenis akıcı kaydırma entegrasyonu.",
            "İngilizce ve Türkçe arasında anlık geçişi destekleyen dinamik istemci taraflı yerelleştirme motoru.",
            "Masaüstü ve mobil ekranlarda dengeli hiyerarşi için optimize edilmiş duyarlı iki sütunlu editoryal ızgara düzeni.",
            "Lüks karanlık estetik için ince ayarlı SVG noise dokusu ve glassmorphism arka plan filtreleri."
        ],
        tagsEN: [
            "Vanilla JS",
            "CSS Architecture",
            "Lenis Scroll",
            "UI UX Design",
            "GitHub Pages"
        ],
        tagsTR: [
            "Saf JavaScript",
            "CSS Mimarisi",
            "Lenis Scroll",
            "Arayüz Tasarımı",
            "GitHub Pages"
        ],
        Images: [],
        previewType: "portfolio",
        previewHeaderEN: "EDITORIAL STATIC ARCHITECTURE",
        previewHeaderTR: "EDİTORYAL STATİK MİMARİ",
        previewFooterEN: "HTML5 · CSS3 · ES6+ · EN/TR · Lenis",
        previewFooterTR: "HTML5 · CSS3 · ES6+ · EN/TR · Lenis",
        alt: "alibahayorgancioglu.com Personal Portfolio Architecture",
        link: "https://github.com/Bahabie/alibahayorgancioglu.com"
    }
};

function buildArchitecturalPreviewSVG(type) {
    if (type === "ironos") {
        return `
            <svg class="preview-svg" viewBox="0 0 420 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IronOS Diegetic Desktop OS and Passive View MVP Diagram">
                <!-- Diegetic Desktop Window Shell -->
                <rect x="18" y="14" width="214" height="130" rx="8" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>
                <line x1="18" y1="36" x2="232" y2="36" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>
                <circle cx="32" cy="25" r="2.5" fill="currentColor" fill-opacity="0.45"/>
                <circle cx="42" cy="25" r="2.5" fill="currentColor" fill-opacity="0.25"/>
                <circle cx="52" cy="25" r="2.5" fill="currentColor" fill-opacity="0.15"/>
                <text x="66" y="28" fill="currentColor" fill-opacity="0.65" font-size="8.5" font-family="Manrope, sans-serif" letter-spacing="1.2">IRONOS // UI TOOLKIT</text>

                <!-- Inner Diegetic Panels -->
                <rect x="30" y="48" width="84" height="82" rx="4" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"/>
                <line x1="40" y1="64" x2="96" y2="64" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5"/>
                <line x1="40" y1="78" x2="86" y2="78" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5"/>
                <line x1="40" y1="92" x2="102" y2="92" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5"/>
                <line x1="40" y1="106" x2="78" y2="106" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.5"/>

                <rect x="124" y="48" width="96" height="36" rx="4" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"/>
                <text x="134" y="69" fill="currentColor" fill-opacity="0.72" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">PASSIVE VIEW</text>

                <rect x="124" y="94" width="96" height="36" rx="4" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"/>
                <text x="134" y="115" fill="currentColor" fill-opacity="0.72" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">URP RENDER</text>

                <!-- Bidirectional Arrows -->
                <line x1="232" y1="64" x2="274" y2="64" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
                <path d="M269 60L275 64L269 68" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="274" y1="92" x2="232" y2="92" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="3 3"/>
                <path d="M237 88L231 92L237 96" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <!-- Presenter & Zero-GC Nodes -->
                <rect x="276" y="34" width="126" height="50" rx="8" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
                <text x="339" y="56" text-anchor="middle" fill="currentColor" fill-opacity="0.9" font-size="9.5" font-family="Manrope, sans-serif" font-weight="700" letter-spacing="0.8">MVP PRESENTER</text>
                <text x="339" y="71" text-anchor="middle" fill="currentColor" fill-opacity="0.55" font-size="8" font-family="Manrope, sans-serif">Pure C# Logic</text>

                <line x1="339" y1="84" x2="339" y2="112" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>
                <path d="M335 107L339 113L343 107" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <rect x="276" y="114" width="126" height="46" rx="8" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.2"/>
                <text x="339" y="135" text-anchor="middle" fill="currentColor" fill-opacity="0.85" font-size="9" font-family="Manrope, sans-serif" font-weight="600" letter-spacing="0.6">ZERO-GC FORMATTER</text>
                <text x="339" y="149" text-anchor="middle" fill="currentColor" fill-opacity="0.5" font-size="7.8" font-family="Manrope, sans-serif">0 B / Frame Allocation</text>

                <!-- Bottom Spec Bar -->
                <line x1="18" y1="182" x2="402" y2="182" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
                <text x="18" y="198" fill="currentColor" fill-opacity="0.5" font-size="8" font-family="Manrope, sans-serif" letter-spacing="1">DECOUPLED PRESENTATION LAYER · UNITY 6 UI TOOLKIT</text>
            </svg>
        `;
    }

    if (type === "stm32") {
        return `
            <svg class="preview-svg" viewBox="0 0 420 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="STM32 Fire Alarm C11 FSM and Dual Target Verification Diagram">
                <!-- FSM Core Container -->
                <rect x="22" y="14" width="376" height="82" rx="8" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <text x="36" y="32" fill="currentColor" fill-opacity="0.6" font-size="8" font-family="Manrope, sans-serif" font-weight="600" letter-spacing="1.4">PORTABLE C11 CORE · FINITE STATE MACHINE</text>

                <!-- FSM State Nodes -->
                <rect x="38" y="46" width="68" height="32" rx="16" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <text x="72" y="65" text-anchor="middle" fill="currentColor" fill-opacity="0.85" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">NORMAL</text>

                <line x1="106" y1="62" x2="132" y2="62" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <path d="M127 58L133 62L127 66" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <rect x="134" y="46" width="76" height="32" rx="16" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <text x="172" y="65" text-anchor="middle" fill="currentColor" fill-opacity="0.85" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">WARNING</text>

                <line x1="210" y1="62" x2="236" y2="62" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <path d="M231 58L237 62L231 66" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <rect x="238" y="46" width="66" height="32" rx="16" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.4"/>
                <text x="271" y="65" text-anchor="middle" fill="currentColor" fill-opacity="0.95" font-size="8.5" font-family="Manrope, sans-serif" font-weight="700">ALARM</text>

                <line x1="304" y1="62" x2="324" y2="62" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 2"/>

                <rect x="326" y="46" width="58" height="32" rx="16" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.2"/>
                <text x="355" y="65" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">FAULT</text>

                <!-- Split Connectors to Hardware & Host -->
                <line x1="126" y1="96" x2="126" y2="128" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <path d="M122 123L126 129L130 123" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <line x1="294" y1="96" x2="294" y2="128" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/>
                <path d="M290 123L294 129L298 123" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <!-- Target Hardware Box -->
                <rect x="22" y="130" width="180" height="58" rx="8" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>
                <text x="112" y="154" text-anchor="middle" fill="currentColor" fill-opacity="0.9" font-size="9.5" font-family="Manrope, sans-serif" font-weight="700" letter-spacing="0.8">STM32F4 HAL FIRMWARE</text>
                <text x="112" y="170" text-anchor="middle" fill="currentColor" fill-opacity="0.55" font-size="8" font-family="Manrope, sans-serif">Target MCU Peripheral Layer</text>

                <!-- Host Simulator & CI Box -->
                <rect x="218" y="130" width="180" height="58" rx="8" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>
                <text x="308" y="154" text-anchor="middle" fill="currentColor" fill-opacity="0.9" font-size="9.5" font-family="Manrope, sans-serif" font-weight="700" letter-spacing="0.8">HOST SIMULATOR &amp; CI</text>
                <text x="308" y="170" text-anchor="middle" fill="currentColor" fill-opacity="0.55" font-size="8" font-family="Manrope, sans-serif">Unit Tests · Automated Pipeline</text>
            </svg>
        `;
    }

    return `
        <svg class="preview-svg" viewBox="0 0 420 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="alibahayorgancioglu.com Zero-Dependency Portfolio Architecture Diagram">
            <!-- Minimalist Browser Wireframe -->
            <rect x="24" y="14" width="372" height="176" rx="8" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>
            <line x1="24" y1="38" x2="396" y2="38" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>
            <text x="40" y="29" fill="currentColor" fill-opacity="0.7" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600" letter-spacing="1.2">ALIBAHAYORGANCIOGLU.COM</text>
            <rect x="314" y="21" width="30" height="12" rx="6" stroke="currentColor" stroke-opacity="0.35" stroke-width="1"/>
            <text x="329" y="29.5" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="7" font-family="Manrope, sans-serif">EN/TR</text>
            <rect x="350" y="21" width="32" height="12" rx="6" stroke="currentColor" stroke-opacity="0.35" stroke-width="1"/>
            <text x="366" y="29.5" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="7" font-family="Manrope, sans-serif">THEME</text>

            <!-- Hero Typography Lines -->
            <line x1="42" y1="62" x2="176" y2="62" stroke="currentColor" stroke-opacity="0.78" stroke-width="3" stroke-linecap="round"/>
            <line x1="42" y1="76" x2="136" y2="76" stroke="currentColor" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
            <line x1="42" y1="90" x2="210" y2="90" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.5" stroke-linecap="round"/>

            <!-- Lenis Smooth Curve -->
            <path d="M250 92 C282 92, 294 56, 376 56" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.4" fill="none"/>
            <circle cx="250" cy="92" r="2.5" fill="currentColor" fill-opacity="0.6"/>
            <circle cx="376" cy="56" r="2.5" fill="currentColor" fill-opacity="0.8"/>
            <text x="314" y="88" text-anchor="middle" fill="currentColor" fill-opacity="0.48" font-size="7.5" font-family="Manrope, sans-serif" letter-spacing="0.8">LENIS EASING</text>

            <!-- Editorial Cards Grid -->
            <rect x="42" y="112" width="104" height="60" rx="6" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
            <text x="54" y="135" fill="currentColor" fill-opacity="0.8" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">HTML5</text>
            <text x="54" y="151" fill="currentColor" fill-opacity="0.48" font-size="7.5" font-family="Manrope, sans-serif">Semantic DOM</text>

            <rect x="158" y="112" width="104" height="60" rx="6" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
            <text x="170" y="135" fill="currentColor" fill-opacity="0.8" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">CSS3 TOKENS</text>
            <text x="170" y="151" fill="currentColor" fill-opacity="0.48" font-size="7.5" font-family="Manrope, sans-serif">Dark / Light</text>

            <rect x="274" y="112" width="104" height="60" rx="6" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
            <text x="286" y="135" fill="currentColor" fill-opacity="0.8" font-size="8.5" font-family="Manrope, sans-serif" font-weight="600">VANILLA ES6+</text>
            <text x="286" y="151" fill="currentColor" fill-opacity="0.48" font-size="7.5" font-family="Manrope, sans-serif">Zero Build</text>
        </svg>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_THEME_KEY = 'aby-theme';
    const STORAGE_LANG_KEY = 'aby-lang';
    const CONTACT_EMAIL = 'alibahabys@gmail.com';
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    function storageGet(key) {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    }

    function storageSet(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch {
            // Ignore storage errors in restricted environments
        }
    }

    // Lenis Smooth Scroll (respects reduced motion)
    if (typeof Lenis !== 'undefined' && !reducedMotionQuery.matches) {
        lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            if (lenisInstance) {
                lenisInstance.raf(time);
            }
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // Smooth scroll helper
    function smoothScrollTo(selector) {
        const target = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (!target) return;

        if (reducedMotionQuery.matches) {
            const top = target.getBoundingClientRect().top + window.scrollY - 40;
            window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
            return;
        }

        if (lenisInstance) {
            lenisInstance.scrollTo(target, {
                offset: -40,
                duration: 1.15,
                easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
                lock: false
            });
        } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    document.querySelectorAll('nav:not(.contact-links) a[href^="#"], .hero-action-link[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            e.stopPropagation();
            smoothScrollTo(target);
        }, true);
    });

    const logo = document.querySelector('nav:not(.contact-links) .logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            if (reducedMotionQuery.matches) {
                window.scrollTo({ top: 0, behavior: 'auto' });
            } else if (lenisInstance) {
                lenisInstance.scrollTo('top', {
                    duration: 1.15,
                    easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
                });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }, true);
    }

    // Core Controls
    const themeBtn = document.getElementById("theme-switch");
    const langBtn = document.getElementById("lang-switch");
    const body = document.body;

    if (!themeBtn || !langBtn) return;

    // Theme Initialization & Persistence
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme, persist = false) {
        const isLight = theme === 'light';
        body.classList.toggle("light-mode", isLight);
        themeBtn.textContent = isLight ? "☾" : "☀";
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', isLight ? '#fafafa' : '#080808');
        }
        if (persist) {
            storageSet(STORAGE_THEME_KEY, theme);
        }
    }

    const savedTheme = storageGet(STORAGE_THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
        applyTheme(savedTheme, false);
    } else {
        const systemPrefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        applyTheme(systemPrefersLight ? 'light' : 'dark', false);
    }

    function toggleTheme() {
        const nextTheme = body.classList.contains("light-mode") ? 'dark' : 'light';
        applyTheme(nextTheme, true);
        if (isCommandPaletteOpen()) {
            renderCommandPalette();
        }
    }

    themeBtn.addEventListener("click", toggleTheme);

    // Language Dictionary (Unhyphenated, Natural, Human Phrasing)
    const translations = {
        en: {
            "nav-about": "About",
            "nav-skills": "Skills",
            "nav-work": "Work",
            "nav-experience": "Experience",
            "nav-education": "Education",
            "nav-contact": "Contact",

            "hero-line1": "Software",
            "hero-line2": "Developer",
            "hero-sub": "Designing and building dependable software systems rooted in sound architecture, careful engineering, and clear interfaces made for real world use.",
            "hero-meta": "BASED IN TURKEY · OPEN TO OPPORTUNITIES",
            "hero-cta-primary": "Explore Projects ↓",
            "hero-cta-secondary": "Get in Touch",

            "theme-toggle-aria": "Toggle theme",
            "lang-switch-aria": "Switch language",
            "nav-menu-open": "Open navigation menu",
            "nav-menu-close": "Close navigation menu",
            "mobile-nav-aria": "Navigation menu",
            "cmdk-open-aria": "Search",
            "cmdk-dialog-aria": "Command palette",
            "cmdk-input-aria": "Search commands",
            "cmdk-placeholder": "Jump to section, project, or action...",
            "cmdk-hint-nav": "↑↓ Navigate",
            "cmdk-hint-select": "↵ Select",
            "cmdk-hint-close": "Esc Close",
            "cmdk-empty": "No matching commands found",
            "cmdk-group-nav": "Navigation",
            "cmdk-group-projects": "Projects",
            "cmdk-group-actions": "Quick Actions",
            "cmdk-action-theme": "Toggle Theme",
            "cmdk-action-lang": "Switch Language (EN/TR)",
            "cmdk-action-copy": "Copy Email",
            "cmdk-action-github": "Open GitHub",
            "cmdk-action-linkedin": "Open LinkedIn",
            "cmdk-meta-section": "Section",
            "cmdk-meta-project": "Project",
            "cmdk-meta-external": "External",
            "cmdk-meta-dark": "Dark Mode",
            "cmdk-meta-light": "Light Mode",

            "about-title": "About",
            "about-lead": "Software Developer building across scalable Web & SaaS platforms, deterministic embedded firmware, and high-performance system UI architectures.",
            "about-body": "Proficient in modern full-stack ecosystems including Next.js, Python FastAPI, and PostgreSQL, alongside hardware-independent Embedded C11 on STM32F4 and Zero-GC Unity 6 UI Toolkit systems. Adept at integrating AI-assisted workflows and modern UI/UX principles to pair disciplined system architecture with refined, responsive user experiences.",

            "skills-title": "Technical Stack",
            "skills-intro": "Categorized technologies, frameworks, and architectural tooling applied in production.",
            "skills-cat-frontend": "Frontend Architecture",
            "skills-cat-backend": "Backend & Database",
            "skills-cat-embedded": "Embedded, Systems & Game UI",
            "skill-c11": "C11 (Embedded C)",
            "skill-fsm": "Finite State Machines (FSM)",
            "skill-ci": "Unit Testing & CI",
            "skills-cat-cloud": "Cloud, DevOps & Tools",
            "skills-cat-design": "Design & UI UX Systems",

            "section-work": "Featured Work",
            "section-intro": "Production-focused software across Web & SaaS platforms, embedded C11 firmware, and diegetic Unity UI systems.",
            "filter-aria": "Filter projects by category",
            "filter-all": "All",
            "filter-web": "Web & SaaS",
            "filter-embedded": "Embedded",
            "filter-unity": "Unity & UI",
            "proj-spot2tube-badge": "SaaS Platform",
            "badge-spot2tube": "SaaS Platform",
            "proj-spot2tube-desc": "Asynchronous SaaS platform migrating Spotify playlists directly to YouTube Music with live WebSocket telemetry and Postgres queueing.",
            "proj-ironos-badge": "Game / UI Systems",
            "proj-ironos-desc": "Diegetic in-game desktop OS showcase engineered with Unity 6 UI Toolkit (URP), Passive View MVP architecture, and Zero-GC runtime formatters.",
            "proj-stm32-badge": "Embedded Systems",
            "proj-stm32-desc": "Hardware-independent C11 fire detection Finite State Machine and STM32F4 HAL firmware with host simulator, unit tests, and CI pipeline.",
            "proj-portfolio-badge": "Personal Portfolio",
            "proj-portfolio-desc": "Personal software developer portfolio engineered with semantic HTML5, pure JavaScript, smooth Lenis scrolling, and dynamic dual language localization.",
            "view-project": "View project details →",

            "exp-title": "Experience",
            "exp-intro": "Professional track record across production operations and IT infrastructure.",
            "exp-agm-role": "Production and Operations Specialist",
            "exp-agm-period": "Oct 2025 – Feb 2026",
            "exp-agm-b1": "Managed technical operations for SMT and FATP production lines, optimizing hardware calibration and overall system efficiency.",
            "exp-agm-b2": "Streamlined production workflows and supply chain coordination, successfully reducing operational bottlenecks in high precision environments.",
            "exp-titanic-role": "Information Technology Intern",
            "exp-titanic-period": "Jun 2021 – Aug 2022",
            "exp-titanic-b1": "Maintained LAN and WLAN network monitoring and implemented cybersecurity measures for corporate and guest networks.",
            "exp-titanic-b2": "Managed Property Management Systems and resolved hardware, software, and connectivity issues to ensure seamless daily operations.",

            "edu-title": "Education",
            "edu-intro": "Academic and technical foundations in software engineering, web coding, and artificial intelligence.",
            "edu-anadolu-school": "Anadolu University",
            "edu-anadolu-degree": "Associate Degree in Artificial Intelligence Supported Coding",
            "edu-anadolu-period": "2026 – Present",
            "edu-anadolu-desc": "Focusing on algorithmic problem solving, modern AI integration pipelines, machine learning foundations, and advanced coding methodologies.",
            "edu-ataturk-school": "Atatürk University",
            "edu-ataturk-degree": "Associate Degree in Web Design and Coding",
            "edu-ataturk-period": "2023 – 2026",
            "edu-ataturk-desc": "Curriculum covering full stack web architectures, UI and UX principles, modern JavaScript, database management, and responsive frontend systems.",
            "edu-kucukyali-school": "Küçükyalı Vocational & Technical High School",
            "edu-kucukyali-degree": "Web Design and Coding",
            "edu-kucukyali-period": "2018 – 2022",
            "edu-kucukyali-desc": "Hands-on technical training in HTML5, CSS3, JavaScript fundamentals, algorithms, and foundational web development.",

            "contact-label": "Get in touch",
            "contact-sub": "Open to full time engineering roles and high impact software collaborations.",
            "copy-email-btn": "Copy",
            "copy-email-copied": "Copied",
            "copy-email-aria": "Copy email address",
            "toast-email-copied": "Email copied to clipboard"
        },
        tr: {
            "nav-about": "Hakkımda",
            "nav-skills": "Yetenekler",
            "nav-work": "Projeler",
            "nav-experience": "Deneyim",
            "nav-education": "Eğitim",
            "nav-contact": "İletişim",

            "hero-line1": "Yazılım",
            "hero-line2": "Geliştirici",
            "hero-sub": "Sağlam mimari, özenli mühendislik ve sade arayüzler üzerine kurulu, gerçek dünya ihtiyaçlarına dayanan güvenilir yazılım sistemleri tasarlıyor ve geliştiriyorum.",
            "hero-meta": "TÜRKİYE MERKEZLİ · FIRSATLARA AÇIK",
            "hero-cta-primary": "Projeleri İncele ↓",
            "hero-cta-secondary": "İletişime Geç",

            "theme-toggle-aria": "Temayı değiştir",
            "lang-switch-aria": "Dili değiştir",
            "nav-menu-open": "Navigasyon menüsünü aç",
            "nav-menu-close": "Navigasyon menüsünü kapat",
            "mobile-nav-aria": "Navigasyon menüsü",
            "cmdk-open-aria": "Ara",
            "cmdk-dialog-aria": "Komut paleti",
            "cmdk-input-aria": "Komut ara",
            "cmdk-placeholder": "Bölüm, proje veya işlem ara...",
            "cmdk-hint-nav": "↑↓ Gezin",
            "cmdk-hint-select": "↵ Seç",
            "cmdk-hint-close": "Esc Kapat",
            "cmdk-empty": "Eşleşen komut bulunamadı",
            "cmdk-group-nav": "Navigasyon",
            "cmdk-group-projects": "Projeler",
            "cmdk-group-actions": "Hızlı İşlemler",
            "cmdk-action-theme": "Temayı Değiştir",
            "cmdk-action-lang": "Dili Değiştir (EN/TR)",
            "cmdk-action-copy": "E-posta Adresini Kopyala",
            "cmdk-action-github": "GitHub'ı Aç",
            "cmdk-action-linkedin": "LinkedIn'i Aç",
            "cmdk-meta-section": "Bölüm",
            "cmdk-meta-project": "Proje",
            "cmdk-meta-external": "Harici",
            "cmdk-meta-dark": "Karanlık Mod",
            "cmdk-meta-light": "Aydınlık Mod",

            "about-title": "Hakkımda",
            "about-lead": "Ölçeklenebilir Web ve SaaS platformları, kararlı gömülü sistem yazılımları ve yüksek performanslı arayüz mimarileri geliştiren Yazılım Geliştirici.",
            "about-body": "Next.js, Python FastAPI ve PostgreSQL gibi modern web ekosistemlerinin yanı sıra STM32F4 üzerinde donanımdan bağımsız Gömülü C11 ve Zero-GC Unity 6 UI Toolkit sistemlerinde yetkin. Disiplinli sistem mimarisini yalın ve akıcı kullanıcı deneyimleriyle buluşturmak için modern arayüz ilkelerini ve yapay zeka destekli geliştirme süreçlerini etkin biçimde kullanıyorum.",

            "skills-title": "Teknoloji Yığını",
            "skills-intro": "Geliştirme ve üretim süreçlerinde kullandığım teknolojiler, kütüphaneler ve mimari araçlar.",
            "skills-cat-frontend": "Ön Yüz Mimarisi",
            "skills-cat-backend": "Arka Yüz ve Veritabanı",
            "skills-cat-embedded": "Gömülü, Sistem ve Oyun Arayüzü",
            "skill-c11": "C11 (Gömülü C)",
            "skill-fsm": "Sonlu Durum Makineleri (FSM)",
            "skill-ci": "Birim Testi ve CI",
            "skills-cat-cloud": "Bulut, DevOps ve Araçlar",
            "skills-cat-design": "Tasarım ve UI UX Sistemleri",

            "section-work": "Öne Çıkan Projeler",
            "section-intro": "Web ve SaaS platformları, gömülü C11 donanım yazılımları ve oyun içi Unity arayüz sistemleri alanında öne çıkan projeler.",
            "filter-aria": "Projeleri kategoriye göre filtrele",
            "filter-all": "Tümü",
            "filter-web": "Web & SaaS",
            "filter-embedded": "Gömülü",
            "filter-unity": "Unity & UI",
            "proj-spot2tube-badge": "SaaS Platformu",
            "badge-spot2tube": "SaaS Platformu",
            "proj-spot2tube-desc": "Spotify çalma listelerini canlı WebSocket takibi ve Postgres kuyruk mimarisiyle YouTube Music platformuna aktaran asenkron SaaS uygulaması.",
            "proj-ironos-badge": "Oyun / Arayüz Sistemleri",
            "proj-ironos-desc": "Unity 6 UI Toolkit (URP), Passive View MVP mimarisi ve Zero-GC çalışma zamanı biçimlendiricileri ile geliştirilmiş oyun içi diegetik masaüstü işletim sistemi arayüzü.",
            "proj-stm32-badge": "Gömülü Sistemler",
            "proj-stm32-desc": "Donanımdan bağımsız C11 yangın algılama Sonlu Durum Makinesi (FSM), STM32F4 HAL yazılımı, host simülatörü, birim testleri ve CI hattı.",
            "proj-portfolio-badge": "Kişisel Portfolyo",
            "proj-portfolio-desc": "Semantik HTML5, saf JavaScript, akıcı Lenis kaydırma deneyimi ve dinamik iki dilli altyapıyla geliştirilmiş kişisel yazılım geliştirici portfolyosu.",
            "view-project": "Projeyi gör →",

            "exp-title": "Deneyim",
            "exp-intro": "Üretim operasyonları ve bilgi teknolojileri altyapısı alanlarındaki profesyonel iş deneyimlerim.",
            "exp-agm-role": "Üretim ve Operasyon Uzmanı",
            "exp-agm-period": "Eki 2025 – Şub 2026",
            "exp-agm-b1": "SMT ve FATP üretim hatlarının teknik operasyonlarını yönetti; donanım kalibrasyonunu ve genel sistem verimliliğini optimize etti.",
            "exp-agm-b2": "Üretim iş akışlarını ve tedarik zinciri koordinasyonunu optimize ederek yüksek hassasiyetli üretim ortamlarındaki operasyonel darboğazları azalttı.",
            "exp-titanic-role": "Bilgi Teknolojileri Stajyeri",
            "exp-titanic-period": "Haz 2021 – Ağu 2022",
            "exp-titanic-b1": "Kurumsal ve misafir ağlarında LAN ve WLAN ağ izleme süreçlerini yürüttü; temel siber güvenlik önlemlerini uyguladı.",
            "exp-titanic-b2": "Otel Yönetim Sistemlerini yönetti; donanım, yazılım ve ağ bağlantı sorunlarını çözerek kesintisiz günlük operasyon sağladı.",

            "edu-title": "Eğitim",
            "edu-intro": "Yazılım geliştirme, web kodlama ve yapay zeka alanlarındaki akademik ve teknik eğitim geçmişim.",
            "edu-anadolu-school": "Anadolu Üniversitesi",
            "edu-anadolu-degree": "Ön Lisans, Yapay Zeka Destekli Kodlama",
            "edu-anadolu-period": "2026 – Günümüz",
            "edu-anadolu-desc": "Algoritmik problem çözme, modern yapay zeka entegrasyonu, makine öğrenimi temelleri ve ileri kodlama teknikleri üzerine odaklanmaktadır.",
            "edu-ataturk-school": "Atatürk Üniversitesi",
            "edu-ataturk-degree": "Ön Lisans, Web Tasarım ve Kodlama",
            "edu-ataturk-period": "2023 – 2026",
            "edu-ataturk-desc": "Kapsamlı web mimarileri, UI ve UX ilkeleri, modern JavaScript, veritabanı yönetimi ve duyarlı arayüz sistemlerini kapsayan kapsamlı müfredat.",
            "edu-kucukyali-school": "Küçükyalı Mesleki ve Teknik Anadolu Lisesi",
            "edu-kucukyali-degree": "Web Tasarım ve Kodlama Bölümü",
            "edu-kucukyali-period": "2018 – 2022",
            "edu-kucukyali-desc": "HTML5, CSS3, temel JavaScript, algoritmalar ve uygulamalı teknik eğitim ile yazılım geliştirme ve web kodlama temellerini oluşturdu.",

            "contact-label": "İletişime Geçin",
            "contact-sub": "Tam zamanlı yazılım pozisyonlarına ve yenilikçi projelere açığım.",
            "copy-email-btn": "Kopyala",
            "copy-email-copied": "Kopyalandı",
            "copy-email-aria": "E-posta adresini kopyala",
            "toast-email-copied": "E-posta adresi kopyalandı"
        }
    };

    const savedLang = storageGet(STORAGE_LANG_KEY);
    currentLanguage = (savedLang === "tr" || savedLang === "en") ? savedLang : "en";

    function t(key) {
        return translations[currentLanguage]?.[key] ?? translations.en?.[key] ?? "";
    }

    function applyLanguage(lang, { persist = false, immediate = false } = {}) {
        currentLanguage = lang === "tr" ? "tr" : "en";
        document.documentElement.lang = currentLanguage;
        langBtn.textContent = currentLanguage === "en" ? "TR" : "EN";
        if (persist) {
            storageSet(STORAGE_LANG_KEY, currentLanguage);
        }

        updateText(immediate);

        const projectModalEl = document.getElementById('project-modal');
        if (projectModalEl && projectModalEl.classList.contains('active')) {
            refreshModalForLanguage();
        }
        if (typeof isCommandPaletteOpen === 'function' && isCommandPaletteOpen()) {
            renderCommandPalette();
        }
        if (typeof syncMobileMenuAria === 'function') {
            syncMobileMenuAria();
        }
        if (typeof syncCmdkTooltip === 'function') {
            syncCmdkTooltip();
        }
    }

    function toggleLanguage() {
        const nextLang = currentLanguage === "en" ? "tr" : "en";
        applyLanguage(nextLang, { persist: true, immediate: false });
    }

    langBtn.addEventListener("click", toggleLanguage);

    function updateText(immediate = false) {
        const shouldSkipFade = immediate || reducedMotionQuery.matches;
        document.querySelectorAll("[data-lang]").forEach(el => {
            const key = el.getAttribute("data-lang");
            const nextText = translations[currentLanguage]?.[key];
            if (!nextText) return;

            if (shouldSkipFade) {
                el.textContent = nextText;
            } else {
                el.style.opacity = 0;
                setTimeout(() => {
                    el.textContent = nextText;
                    el.style.opacity = '';
                }, 180);
            }
        });

        document.querySelectorAll("[data-lang-aria]").forEach(el => {
            const key = el.getAttribute("data-lang-aria");
            const nextAria = translations[currentLanguage]?.[key];
            if (nextAria) {
                el.setAttribute("aria-label", nextAria);
            }
        });

        const cmdkInputEl = document.getElementById('cmdk-input');
        if (cmdkInputEl) {
            cmdkInputEl.placeholder = t("cmdk-placeholder");
        }
    }

    const style = document.createElement('style');
    style.innerHTML = `[data-lang] { transition: opacity 0.18s ease-in-out; }`;
    document.head.appendChild(style);

    // Overlay Elements & Centralized Scroll Lock
    const projectModal = document.getElementById('project-modal');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const mobileNavBackdrop = document.querySelector('.mobile-nav-backdrop');
    const cmdkTrigger = document.getElementById('cmdk-trigger');
    const cmdkModal = document.getElementById('command-palette');
    const cmdkOverlay = document.querySelector('.cmdk-overlay');
    const cmdkInput = document.getElementById('cmdk-input');
    const cmdkList = document.getElementById('cmdk-list');

    function isProjectModalOpen() {
        return Boolean(projectModal && projectModal.classList.contains('active'));
    }

    function isMobileNavOpen() {
        return Boolean(mobileNavDrawer && mobileNavDrawer.classList.contains('is-open'));
    }

    function isCommandPaletteOpen() {
        return Boolean(cmdkModal && cmdkModal.classList.contains('active'));
    }

    function syncBodyScrollLock() {
        const shouldLock = isProjectModalOpen() || isMobileNavOpen() || isCommandPaletteOpen();
        if (shouldLock) {
            if (lenisInstance) {
                lenisInstance.stop();
            }
            document.body.style.overflow = 'hidden';
        } else {
            if (lenisInstance) {
                lenisInstance.start();
            }
            document.body.style.overflow = '';
        }
    }

    function renderModalVisual(project) {
        const featuredImg = document.getElementById("modal-featured-image");
        const previewFallback = document.getElementById("modal-preview-fallback");
        if (!featuredImg || !previewFallback) return;

        if (project.Images && project.Images.length > 0) {
            featuredImg.src = project.Images[0];
            featuredImg.alt = project.alt || project.title;
            featuredImg.hidden = false;
            previewFallback.hidden = true;
            previewFallback.innerHTML = '';
        } else {
            featuredImg.hidden = true;
            featuredImg.removeAttribute("src");
            featuredImg.alt = "";

            const headerText = currentLanguage === 'tr'
                ? (project.previewHeaderTR || project.badgeTR)
                : (project.previewHeaderEN || project.badgeEN);
            const footerText = currentLanguage === 'tr'
                ? (project.previewFooterTR || project.title)
                : (project.previewFooterEN || project.title);

            previewFallback.innerHTML = `
                <div class="preview-header">
                    <span class="preview-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                    <span>${headerText}</span>
                </div>
                <div class="preview-canvas">
                    ${buildArchitecturalPreviewSVG(project.previewType)}
                </div>
                <div class="preview-footer">
                    <span class="preview-footer-label">${project.title}</span>
                    <span>${footerText}</span>
                </div>
            `;
            previewFallback.hidden = false;
        }
    }

    function openProjectModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;

        currentModalProjectId = projectId;

        document.getElementById("modal-title").textContent = project.title;
        document.getElementById("modal-badge").textContent = currentLanguage === 'tr' ? project.badgeTR : project.badgeEN;
        renderModalVisual(project);
        document.getElementById("modal-link").href = project.link;

        const description = currentLanguage === 'tr' ? project.descriptionTR : project.descriptionEN;
        document.getElementById("modal-description").textContent = description;

        // Architecture list
        const archTitle = document.getElementById("modal-arch-title");
        if (archTitle) {
            archTitle.textContent = currentLanguage === 'tr' ? "Teknik Mimari ve Özellikler" : "Key Architecture & Core Features";
        }

        const archContainer = document.getElementById("modal-architecture");
        if (archContainer) {
            archContainer.innerHTML = '';
            const archList = currentLanguage === 'tr' ? project.architectureTR : project.architectureEN;
            archList.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                archContainer.appendChild(li);
            });
        }

        // Tags
        const currentTags = currentLanguage === 'tr' ? project.tagsTR : project.tagsEN;
        const tagsContainer = document.getElementById('modal-tags');
        tagsContainer.innerHTML = '';
        currentTags.forEach(tag => {
            const tagEl = document.createElement('span');
            tagEl.className = 'modal-tag';
            tagEl.textContent = tag;
            tagsContainer.appendChild(tagEl);
        });

        const modalLink = document.getElementById('modal-link');
        modalLink.textContent = currentLanguage === 'tr' ? "GitHub'da İncele →" : 'View on GitHub →';

        projectModal.classList.add('active');
        projectModal.setAttribute('aria-hidden', 'false');
        syncBodyScrollLock();
    }

    function closeProjectModal() {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
        currentModalProjectId = null;
        syncBodyScrollLock();
    }

    function refreshModalForLanguage() {
        if (!projectModal.classList.contains('active')) return;

        const projectId = currentModalProjectId || 'spot2tube';
        const project = projectsData[projectId];
        if (!project) return;

        const modalBadge = document.getElementById('modal-badge');
        const descriptionEl = document.getElementById('modal-description');
        const archTitle = document.getElementById("modal-arch-title");
        const archContainer = document.getElementById("modal-architecture");
        const tagsContainer = document.getElementById('modal-tags');
        const modalLink = document.getElementById('modal-link');

        if (modalBadge) modalBadge.textContent = currentLanguage === 'tr' ? project.badgeTR : project.badgeEN;
        if (archTitle) archTitle.textContent = currentLanguage === 'tr' ? "Teknik Mimari ve Özellikler" : "Key Architecture & Core Features";

        renderModalVisual(project);

        descriptionEl.style.opacity = 0;
        setTimeout(() => {
            descriptionEl.textContent = currentLanguage === 'tr' ? project.descriptionTR : project.descriptionEN;
            descriptionEl.style.opacity = 1;
        }, 150);

        if (archContainer) {
            archContainer.innerHTML = '';
            const archList = currentLanguage === 'tr' ? project.architectureTR : project.architectureEN;
            archList.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                archContainer.appendChild(li);
            });
        }

        const currentTags = currentLanguage === 'tr' ? project.tagsTR : project.tagsEN;
        tagsContainer.innerHTML = '';
        currentTags.forEach(tag => {
            const tagEl = document.createElement('span');
            tagEl.className = 'modal-tag';
            tagEl.textContent = tag;
            tagsContainer.appendChild(tagEl);
        });

        modalLink.textContent = currentLanguage === 'tr' ? "GitHub'da İncele →" : 'View on GitHub →';
    }

    // Event listeners for project cards
    const projectCards = document.querySelectorAll('.project-card[data-project-id]');
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project-id');
            openProjectModal(projectId);
        });
    });

    // Project Category Filter
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    let filterTimeoutId = null;

    function applyProjectFilter(selectedFilter) {
        if (filterTimeoutId) {
            clearTimeout(filterTimeoutId);
            filterTimeoutId = null;
        }

        const cardsToHide = [];
        const cardsToShow = [];

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const matches = selectedFilter === 'all' || category === selectedFilter;
            if (matches) {
                cardsToShow.push(card);
            } else {
                cardsToHide.push(card);
            }
        });

        const visibleHiding = cardsToHide.filter(card => !card.classList.contains('is-hidden'));
        visibleHiding.forEach(card => {
            card.classList.remove('is-filtered-visible', 'is-filtering-in');
            card.classList.add('is-filtering-out');
        });

        const revealMatching = () => {
            cardsToHide.forEach(card => {
                card.classList.remove('is-filtering-out', 'is-filtered-visible', 'is-filtering-in');
                card.classList.add('is-hidden');
            });

            const newlyRevealed = [];
            cardsToShow.forEach(card => {
                const wasHidden = card.classList.contains('is-hidden');
                card.classList.remove('is-hidden', 'is-filtering-out');
                card.classList.add('active');
                if (wasHidden) {
                    card.classList.remove('is-filtered-visible');
                    card.classList.add('is-filtering-in');
                    newlyRevealed.push(card);
                } else {
                    card.classList.add('is-filtered-visible');
                }
            });

            if (newlyRevealed.length > 0) {
                requestAnimationFrame(() => {
                    newlyRevealed.forEach(card => {
                        void card.offsetWidth;
                        card.classList.remove('is-filtering-in');
                        card.classList.add('is-filtered-visible');
                    });
                });
            }

            if (lenisInstance && typeof lenisInstance.resize === 'function') {
                lenisInstance.resize();
            }
            if (typeof scheduleScrollProgress === 'function') {
                scheduleScrollProgress();
            }
        };

        if (visibleHiding.length > 0 && !reducedMotionQuery.matches) {
            filterTimeoutId = setTimeout(revealMatching, 180);
        } else {
            revealMatching();
        }
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            filterButtons.forEach(other => {
                const isSelected = other === btn;
                other.classList.toggle('is-active', isSelected);
                other.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
            });
            applyProjectFilter(filterValue);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeProjectModal);
    }

    // Mobile Navigation Drawer
    function syncMobileMenuAria() {
        if (!mobileMenuToggle) return;
        const open = isMobileNavOpen();
        mobileMenuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileMenuToggle.setAttribute('aria-label', t(open ? 'nav-menu-close' : 'nav-menu-open'));
    }

    function openMobileNav() {
        if (!mobileNavDrawer || !mobileMenuToggle) return;
        if (isCommandPaletteOpen()) closeCommandPalette(false);
        if (isProjectModalOpen()) closeProjectModal();

        mobileNavDrawer.classList.add('is-open');
        mobileNavDrawer.setAttribute('aria-hidden', 'false');
        mobileMenuToggle.classList.add('is-open');
        syncMobileMenuAria();
        syncBodyScrollLock();

        const firstLink = mobileNavDrawer.querySelector('.mobile-nav-link');
        if (firstLink) {
            setTimeout(() => firstLink.focus({ preventScroll: true }), 40);
        }
    }

    function closeMobileNav(restoreFocus = false) {
        if (!mobileNavDrawer || !mobileMenuToggle) return;
        mobileNavDrawer.classList.remove('is-open');
        mobileNavDrawer.setAttribute('aria-hidden', 'true');
        mobileMenuToggle.classList.remove('is-open');
        syncMobileMenuAria();
        syncBodyScrollLock();

        if (restoreFocus) {
            mobileMenuToggle.focus({ preventScroll: true });
        }
    }

    if (mobileMenuToggle && mobileNavDrawer) {
        mobileMenuToggle.addEventListener('click', () => {
            if (isMobileNavOpen()) {
                closeMobileNav(false);
            } else {
                openMobileNav();
            }
        });

        if (mobileNavBackdrop) {
            mobileNavBackdrop.addEventListener('click', () => closeMobileNav(true));
        }

        mobileNavDrawer.querySelectorAll('.mobile-nav-link[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || href === '#') return;
                const target = document.querySelector(href);
                if (!target) return;
                e.preventDefault();
                closeMobileNav(false);
                smoothScrollTo(target);
            });
        });

        const desktopMediaQuery = window.matchMedia('(min-width: 769px)');
        const handleDesktopMediaChange = (event) => {
            if (event.matches && isMobileNavOpen()) {
                closeMobileNav(false);
            }
        };
        if (typeof desktopMediaQuery.addEventListener === 'function') {
            desktopMediaQuery.addEventListener('change', handleDesktopMediaChange);
        }
    }

    // Minimalist Toast & One-Click Copy Email
    const toastEl = document.getElementById('toast');
    const toastMsgEl = document.getElementById('toast-message');
    const copyEmailBtn = document.getElementById('copy-email-btn');
    let toastTimeoutId = null;
    let copyBtnTimeoutId = null;

    function showToast(message) {
        if (!toastEl || !toastMsgEl) return;
        toastMsgEl.textContent = message;
        toastEl.classList.add('is-visible');

        if (toastTimeoutId) {
            clearTimeout(toastTimeoutId);
        }
        toastTimeoutId = setTimeout(() => {
            toastEl.classList.remove('is-visible');
            toastTimeoutId = null;
        }, 2200);
    }

    function copyTextFallback(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
        } catch {
            // Ignore fallback copy failure
        }
        document.body.removeChild(textarea);
    }

    function copyEmailToClipboard() {
        const onCopied = () => {
            if (copyEmailBtn) {
                copyEmailBtn.classList.add('is-copied');
                const labelEl = copyEmailBtn.querySelector('.copy-email-label');
                if (labelEl) {
                    labelEl.textContent = t('copy-email-copied');
                }
                if (copyBtnTimeoutId) {
                    clearTimeout(copyBtnTimeoutId);
                }
                copyBtnTimeoutId = setTimeout(() => {
                    copyEmailBtn.classList.remove('is-copied');
                    if (labelEl) {
                        labelEl.textContent = t('copy-email-btn');
                    }
                    copyBtnTimeoutId = null;
                }, 2200);
            }
            showToast(t('toast-email-copied'));
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(CONTACT_EMAIL).then(onCopied).catch(() => {
                copyTextFallback(CONTACT_EMAIL);
                onCopied();
            });
        } else {
            copyTextFallback(CONTACT_EMAIL);
            onCopied();
        }
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyEmailToClipboard);
    }

    // Minimalist Command Palette (Cmd+K / Ctrl+K)
    const isApplePlatform = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    const cmdkShortcutLabel = isApplePlatform ? '⌘K' : 'Ctrl+K';

    function syncCmdkTooltip() {
        if (!cmdkTrigger) return;
        const tooltipText = `${t('cmdk-open-aria')} (${cmdkShortcutLabel})`;
        cmdkTrigger.setAttribute('data-tooltip', tooltipText);
        cmdkTrigger.setAttribute('title', tooltipText);
        cmdkTrigger.setAttribute('aria-label', tooltipText);
    }

    let cmdkActiveIndex = 0;
    let cmdkFilteredItems = [];
    let cmdkLastFocusedElement = null;

    function getCommandItems() {
        const isLight = body.classList.contains('light-mode');
        const nextThemeMeta = isLight ? t('cmdk-meta-dark') : t('cmdk-meta-light');
        const nextLangMeta = currentLanguage === 'en' ? 'TR' : 'EN';

        const navSections = [
            { id: 'about', langKey: 'nav-about', keywords: 'about hakkımda bio summary developer' },
            { id: 'skills', langKey: 'nav-skills', keywords: 'skills yetenekler stack tech nextjs fastapi stm32 unity' },
            { id: 'work', langKey: 'nav-work', keywords: 'work projects projeler portfolio featured' },
            { id: 'experience', langKey: 'nav-experience', keywords: 'experience deneyim career agm titanic work history' },
            { id: 'education', langKey: 'nav-education', keywords: 'education eğitim university anadolu atatürk' },
            { id: 'contact', langKey: 'nav-contact', keywords: 'contact iletişim email mail social hire' }
        ];

        const sectionCommands = navSections.map(sec => ({
            id: `nav-${sec.id}`,
            group: t('cmdk-group-nav'),
            icon: '#',
            title: t(sec.langKey),
            meta: t('cmdk-meta-section'),
            keywords: `${translations.en[sec.langKey]} ${translations.tr[sec.langKey]} ${sec.keywords}`,
            action: () => {
                closeCommandPalette(false);
                smoothScrollTo(`#${sec.id}`);
            }
        }));

        const projectCommands = Object.entries(projectsData).map(([projectId, project]) => ({
            id: `proj-${projectId}`,
            group: t('cmdk-group-projects'),
            icon: '↗',
            title: project.title,
            meta: currentLanguage === 'tr' ? project.badgeTR.split('·')[0].trim() : project.badgeEN.split('·')[0].trim(),
            keywords: `${project.title} ${project.badgeEN} ${project.badgeTR} ${project.tagsEN.join(' ')} ${project.tagsTR.join(' ')}`,
            action: () => {
                closeCommandPalette(false);
                openProjectModal(projectId);
            }
        }));

        const quickActions = [
            {
                id: 'action-theme',
                group: t('cmdk-group-actions'),
                icon: isLight ? '☾' : '☀',
                title: t('cmdk-action-theme'),
                meta: nextThemeMeta,
                keywords: 'theme tema dark light mode karanlık aydınlık görünüm',
                action: () => {
                    toggleTheme();
                    closeCommandPalette(true);
                }
            },
            {
                id: 'action-lang',
                group: t('cmdk-group-actions'),
                icon: '文',
                title: t('cmdk-action-lang'),
                meta: nextLangMeta,
                keywords: 'language dil english turkish ingilizce türkçe en tr',
                action: () => {
                    toggleLanguage();
                    closeCommandPalette(true);
                }
            },
            {
                id: 'action-copy-email',
                group: t('cmdk-group-actions'),
                icon: '⎘',
                title: t('cmdk-action-copy'),
                meta: CONTACT_EMAIL,
                keywords: 'copy email mail e-posta kopyala contact address alibahabys',
                action: () => {
                    closeCommandPalette(true);
                    copyEmailToClipboard();
                }
            },
            {
                id: 'action-github',
                group: t('cmdk-group-actions'),
                icon: '↗',
                title: t('cmdk-action-github'),
                meta: t('cmdk-meta-external'),
                keywords: 'github code repo bahabie open source',
                action: () => {
                    closeCommandPalette(true);
                    window.open('https://github.com/Bahabie', '_blank', 'noopener,noreferrer');
                }
            },
            {
                id: 'action-linkedin',
                group: t('cmdk-group-actions'),
                icon: '↗',
                title: t('cmdk-action-linkedin'),
                meta: t('cmdk-meta-external'),
                keywords: 'linkedin profile network connect career',
                action: () => {
                    closeCommandPalette(true);
                    window.open('https://www.linkedin.com/in/ali-baha-yorgancioglu/', '_blank', 'noopener,noreferrer');
                }
            }
        ];

        return [...sectionCommands, ...projectCommands, ...quickActions];
    }

    function updateCommandSelection(nextIndex, scrollIntoView = true) {
        if (cmdkFilteredItems.length === 0) {
            cmdkActiveIndex = -1;
            if (cmdkInput) cmdkInput.removeAttribute('aria-activedescendant');
            return;
        }
        const total = cmdkFilteredItems.length;
        cmdkActiveIndex = ((nextIndex % total) + total) % total;

        const optionEls = cmdkList ? cmdkList.querySelectorAll('.cmdk-item') : [];
        optionEls.forEach((el, idx) => {
            const isSelected = idx === cmdkActiveIndex;
            el.classList.toggle('is-selected', isSelected);
            el.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            if (isSelected) {
                if (cmdkInput) cmdkInput.setAttribute('aria-activedescendant', el.id);
                if (scrollIntoView) {
                    el.scrollIntoView({ block: 'nearest' });
                }
            }
        });
    }

    function renderCommandPalette() {
        if (!cmdkList || !cmdkInput) return;

        const query = cmdkInput.value.trim().toLowerCase();
        const allItems = getCommandItems();
        cmdkFilteredItems = query
            ? allItems.filter(item =>
                item.title.toLowerCase().includes(query) ||
                item.group.toLowerCase().includes(query) ||
                item.meta.toLowerCase().includes(query) ||
                item.keywords.toLowerCase().includes(query)
            )
            : allItems;

        cmdkList.innerHTML = '';

        if (cmdkFilteredItems.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'cmdk-empty';
            emptyEl.textContent = t('cmdk-empty');
            cmdkList.appendChild(emptyEl);
            cmdkActiveIndex = -1;
            cmdkInput.removeAttribute('aria-activedescendant');
            return;
        }

        let currentGroup = null;
        cmdkFilteredItems.forEach((item, index) => {
            if (item.group !== currentGroup) {
                currentGroup = item.group;
                const groupLabel = document.createElement('div');
                groupLabel.className = 'cmdk-group-label';
                groupLabel.textContent = currentGroup;
                cmdkList.appendChild(groupLabel);
            }

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cmdk-item';
            btn.id = `cmdk-opt-${index}`;
            btn.setAttribute('role', 'option');
            btn.setAttribute('aria-selected', 'false');

            const mainSpan = document.createElement('span');
            mainSpan.className = 'cmdk-item-main';

            const iconSpan = document.createElement('span');
            iconSpan.className = 'cmdk-item-icon';
            iconSpan.setAttribute('aria-hidden', 'true');
            iconSpan.textContent = item.icon;

            const titleSpan = document.createElement('span');
            titleSpan.className = 'cmdk-item-title';
            titleSpan.textContent = item.title;

            mainSpan.appendChild(iconSpan);
            mainSpan.appendChild(titleSpan);

            const metaSpan = document.createElement('span');
            metaSpan.className = 'cmdk-item-meta';
            metaSpan.textContent = item.meta;

            btn.appendChild(mainSpan);
            btn.appendChild(metaSpan);

            btn.addEventListener('pointerenter', () => {
                updateCommandSelection(index, false);
            });

            btn.addEventListener('click', () => {
                item.action();
            });

            cmdkList.appendChild(btn);
        });

        updateCommandSelection(0, false);
    }

    function openCommandPalette() {
        if (!cmdkModal || !cmdkInput) return;
        if (isMobileNavOpen()) closeMobileNav(false);

        cmdkLastFocusedElement = document.activeElement;
        cmdkInput.value = '';
        cmdkInput.placeholder = t('cmdk-placeholder');
        renderCommandPalette();

        cmdkModal.classList.add('active');
        cmdkModal.setAttribute('aria-hidden', 'false');
        syncBodyScrollLock();

        requestAnimationFrame(() => {
            cmdkInput.focus({ preventScroll: true });
        });
    }

    function closeCommandPalette(restoreFocus = true) {
        if (!cmdkModal) return;
        cmdkModal.classList.remove('active');
        cmdkModal.setAttribute('aria-hidden', 'true');
        syncBodyScrollLock();

        if (restoreFocus && cmdkLastFocusedElement && typeof cmdkLastFocusedElement.focus === 'function') {
            cmdkLastFocusedElement.focus({ preventScroll: true });
        }
        cmdkLastFocusedElement = null;
    }

    if (cmdkTrigger) {
        cmdkTrigger.addEventListener('click', () => {
            if (isCommandPaletteOpen()) {
                closeCommandPalette(true);
            } else {
                openCommandPalette();
            }
        });
    }

    if (cmdkOverlay) {
        cmdkOverlay.addEventListener('click', () => closeCommandPalette(true));
    }

    if (cmdkInput) {
        cmdkInput.addEventListener('input', () => {
            renderCommandPalette();
        });

        cmdkInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                updateCommandSelection(cmdkActiveIndex + 1, true);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                updateCommandSelection(cmdkActiveIndex - 1, true);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const selected = cmdkFilteredItems[cmdkActiveIndex];
                if (selected) {
                    selected.action();
                }
            }
        });
    }

    // Global Keyboard Shortcuts (Cmd+K / Ctrl+K & Layered Escape)
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (isCommandPaletteOpen()) {
                closeCommandPalette(true);
            } else {
                openCommandPalette();
            }
            return;
        }

        if (e.key === 'Escape') {
            if (isCommandPaletteOpen()) {
                closeCommandPalette(true);
            } else if (isProjectModalOpen()) {
                closeProjectModal();
            } else if (isMobileNavOpen()) {
                closeMobileNav(true);
            }
        }
    });

    // Subtle Cursor-Tracking Spotlight
    const canHoverFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHoverFinePointer && !reducedMotionQuery.matches) {
        const spotlightTargets = document.querySelectorAll('.project-card, .skills-category, .timeline-item, .education-card');
        spotlightTargets.forEach(card => {
            let spotlightRaf = null;
            card.addEventListener('pointermove', (e) => {
                const clientX = e.clientX;
                const clientY = e.clientY;
                if (spotlightRaf) return;
                spotlightRaf = requestAnimationFrame(() => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--mouse-x', `${(clientX - rect.left).toFixed(1)}px`);
                    card.style.setProperty('--mouse-y', `${(clientY - rect.top).toFixed(1)}px`);
                    spotlightRaf = null;
                });
            }, { passive: true });
        });
    }

    // Scroll Progress Hairline
    const progressBar = document.getElementById('scroll-progress-bar');
    let progressRaf = null;

    function updateScrollProgress() {
        progressRaf = null;
        if (!progressBar) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    function scheduleScrollProgress() {
        if (!progressRaf) {
            progressRaf = requestAnimationFrame(updateScrollProgress);
        }
    }

    window.addEventListener('scroll', scheduleScrollProgress, { passive: true });
    window.addEventListener('resize', scheduleScrollProgress, { passive: true });
    updateScrollProgress();

    // Scroll-Spy Active Nav (IntersectionObserver)
    const sectionIds = ['about', 'skills', 'work', 'experience', 'education', 'contact'];
    const observedSections = sectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);
    const desktopNavLinks = Array.from(document.querySelectorAll('nav:not(.contact-links) .links a[href^="#"]'));
    const mobileDrawerLinks = Array.from(document.querySelectorAll('.mobile-nav-link[href^="#"]'));
    const intersectingSections = new Set();

    function setActiveNavSection(activeId) {
        const targetHref = activeId ? `#${activeId}` : null;
        desktopNavLinks.forEach(link => {
            const isActive = Boolean(targetHref && link.getAttribute('href') === targetHref);
            link.classList.toggle('is-active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
        mobileDrawerLinks.forEach(link => {
            const isActive = Boolean(targetHref && link.getAttribute('href') === targetHref);
            link.classList.toggle('is-active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    function computeActiveSection() {
        if (window.scrollY < 160) {
            setActiveNavSection(null);
            return;
        }
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
            setActiveNavSection('contact');
            return;
        }
        for (const id of sectionIds) {
            if (intersectingSections.has(id)) {
                setActiveNavSection(id);
                return;
            }
        }
    }

    if (observedSections.length > 0 && 'IntersectionObserver' in window) {
        const scrollSpyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    intersectingSections.add(entry.target.id);
                } else {
                    intersectingSections.delete(entry.target.id);
                }
            });
            computeActiveSection();
        }, {
            rootMargin: '-22% 0px -58% 0px',
            threshold: 0
        });

        observedSections.forEach(section => scrollSpyObserver.observe(section));
        window.addEventListener('scroll', computeActiveSection, { passive: true });
    }

    // Apply persisted language immediately on load (no fade flicker)
    applyLanguage(currentLanguage, { persist: false, immediate: true });

    // Scroll reveal observer
    if (reducedMotionQuery.matches) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.08 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

});
