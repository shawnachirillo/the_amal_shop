import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-note">Made with imagination, paper scraps, and grown-up help.</div>
      <div className="footer-links">
        <Link href="/contact">Say hello</Link>
        <span>© {new Date().getFullYear()} The Amal Shop</span>
      </div>
    </footer>
  );
}
