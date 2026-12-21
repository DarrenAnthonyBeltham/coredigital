import {
  FaIndustry,
  FaTruck,
  FaShoppingCart,
  FaBuilding,
  FaBriefcase,
  FaRocket,
} from "react-icons/fa";
import type { Locale } from "@/data/i18n";
import Reveal from "./ui/Reveal";
import styles from "./Industries.module.css";

const INDUSTRIES = [
  {
    icon: FaIndustry,
    nameId: "Manufaktur & Distribusi",
    nameEn: "Manufacturing & Distribution",
    descId: "Portal operasional, inventory multi-gudang, dan otomasi persetujuan.",
    descEn: "Operations portals, multi-warehouse inventory, and approval automation.",
  },
  {
    icon: FaTruck,
    nameId: "Procurement & Logistik",
    nameEn: "Procurement & Logistics",
    descId: "Scan invoice AI OCR, alur PO, dan pencairan vendor otomatis.",
    descEn: "AI OCR invoice capture, PO workflows, and automated vendor payouts.",
  },
  {
    icon: FaShoppingCart,
    nameId: "Ritel & E-Commerce",
    nameEn: "Retail & E-Commerce",
    descId: "Marketplace dua sisi, katalog cepat, dan checkout mobile-first.",
    descEn: "Two-sided marketplaces, fast catalogs, and mobile-first checkout.",
  },
  {
    icon: FaBuilding,
    nameId: "Properti & Developer",
    nameEn: "Property & Developers",
    descId: "Website proyek berkecepatan tinggi, SEO lokal, dan demo unit 3D.",
    descEn: "High-speed project sites, local SEO, and interactive 3D viewers.",
  },
  {
    icon: FaBriefcase,
    nameId: "Perusahaan Jasa & B2B",
    nameEn: "Professional B2B Services",
    descId: "Platform korporasi dwibahasa ID/EN dengan konversi prospek terukur.",
    descEn: "Bilingual ID/EN corporate platforms built for qualified lead flow.",
  },
  {
    icon: FaRocket,
    nameId: "SaaS & Startup",
    nameEn: "SaaS & Startups",
    descId: "Pengembangan MVP full-stack, dashboard analitik, dan arsitektur API.",
    descEn: "Full-stack MVP builds, analytics dashboards, and clean API systems.",
  },
];

export default function Industries({ locale = "id" }: { locale?: Locale }) {
  const isId = locale === "id";

  return (
    <section className={styles.section} aria-label={isId ? "Sektor industri" : "Industries served"}>
      <div className={styles.rail}>
        <div className={styles.head}>
          <span className="eyebrow">
            {isId ? "Solusi Lintas Industri" : "Industry Solutions"}
          </span>
          <h2 className={styles.title}>
            {isId
              ? "Dirancang untuk kebutuhan operasional bisnis modern"
              : "Built for real-world business operations"}
          </h2>
          <p className={styles.lead}>
            {isId
              ? "Dari otomasi keuangan hingga platform web multi-negara — arsitektur kami menyesuaikan alur kerja spesifik tiap industri."
              : "From finance automation to multi-market web platforms — every system is engineered around your industry's exact workflow."}
          </p>
        </div>

        <div className={styles.grid}>
          {INDUSTRIES.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.nameEn} delay={i * 0.04} className={styles.card}>
                <span className={styles.icon}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className={styles.cardTitle}>{isId ? item.nameId : item.nameEn}</h3>
                <p className={styles.cardDesc}>{isId ? item.descId : item.descEn}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
