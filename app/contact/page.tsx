export default function ContactPage() {
  return (
    <section className="page-shell contact-page">
      <div className="page-title paper-green tilt-right">
        <p className="eyebrow">Say hello</p>
        <h1>Contact Amal’s grown-up.</h1>
        <p>Questions, custom requests, and order notes all go directly to a parent.</p>
      </div>
      <form className="contact-form" action="mailto:YOUR-EMAIL@example.com" method="post" encType="text/plain">
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>What are you interested in?
          <select name="interest" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Handmade item</option>
            <option>Custom drawing</option>
            <option>Service</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Message<textarea name="message" rows={6} required /></label>
        <button className="torn-button large" type="submit">Send to grown-up</button>
        <p className="form-note">Replace <strong>YOUR-EMAIL@example.com</strong> in <code>app/contact/page.tsx</code>. For a production site, connect this form to Formspree, Resend, or another secure form service.</p>
      </form>
    </section>
  );
}
