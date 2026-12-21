import { site } from "@/data/site";

export const metadata = {
  title: "SEO & Optimasi Konversi Website",
  description:
    "Jasa audit SEO teknis, optimasi kecepatan Core Web Vitals (<1.2s LCP), dan landing page konversi tinggi untuk bisnis di Jakarta & Asia Tenggara.",
  alternates: {
    canonical: `${site.url}/growth`,
  },
  openGraph: {
    title: "SEO & Optimasi Konversi Website — CoreDigital",
    description:
      "Ubah trafik menjadi prospek berkualitas dengan SEO teknis dan landing page berkecepatan tinggi.",
    url: `${site.url}/growth`,
    type: "website",
  },
};

export default function GrowthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
