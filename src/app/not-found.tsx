import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main-content" className={styles.main}>
        <div className="container">
          <p className="eyebrow">Error 404</p>
          <h1 className={styles.code}>404</h1>
          <h2 className={styles.title}>This page took a different route</h2>
          <p className={styles.desc}>
            The page you were looking for has moved, been renamed, or never existed. Return home or browse our engineering services.
          </p>
          <div className={styles.actions}>
            <Link href="/" className="btn btn-primary">
              Return home
            </Link>
            <Link href="/services" className="btn btn-ghost">
              Explore services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
