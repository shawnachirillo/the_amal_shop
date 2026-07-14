import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="page-shell about-page">
      <div className="page-title paper-pink tilt-left">
        <p className="eyebrow">The maker</p>
        <h1>Hi, I’m Amal.</h1>
        <p>I’m five. I like making colorful things, helping people, and turning regular paper into something special.</p>
      </div>
      <div className="about-collage">
        <div className="portrait-placeholder">Add<br/>Amal’s<br/>photo</div>
        <div className="fact-card paper-yellow tilt-right"><strong>Favorite tools</strong><br/>Crayons, tape, beads, paint, and lots of imagination.</div>
        <div className="fact-card paper-blue tilt-left"><strong>Shop rule</strong><br/>Every item should feel happy, surprising, or both.</div>
      </div>
      <div className="grownup-box">
        <h2>Built safely with grown-up support</h2>
        <p>This website never asks Amal to communicate with customers directly. Her parent controls all accounts, payments, messages, order details, and delivery information.</p>
        <Link href="/shop" className="torn-button">Shop Amal’s creations</Link>
      </div>
    </section>
  );
}
