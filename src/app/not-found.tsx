import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main
        id="main-content"
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          paddingBlock: "8rem 4rem",
        }}
      >
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>
            Error 404
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(5rem, 22vw, 18rem)",
              lineHeight: "0.8",
              letterSpacing: "var(--tracking-display)",
              color: "var(--surface-3)",
              marginBottom: "1.5rem",
            }}
          >
            404
          </h1>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--fs-h2)",
              marginBottom: "1rem",
            }}
          >
            This page took a different route.
          </h2>
          <p style={{ color: "var(--muted)", maxWidth: "30rem", marginBottom: "2.5rem" }}>
            The page you were looking for has moved, been renamed, or never
            existed. The architecture is still intact — let&apos;s get you back.
          </p>
          <Link href="/" className="btn btn-primary">
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
