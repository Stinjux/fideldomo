import { icon, pageHero, breadcrumbLd, SITE, telHref, mapsUrl } from "../../lib.mjs";

const lang = "en";
const path = "/en/contact/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Contact", href: path }];
const mapQuery = encodeURIComponent(`${SITE.address.street}, ${SITE.address.city}, QC ${SITE.address.postal}`);

const body = `
${pageHero({
  lang,
  eyebrow: "Contact us",
  title: "Let’s talk about your project",
  lead: "Feel free to reach out using the form below. For a detailed estimate, please use our online quote form instead.",
  image: "moteurs-vrilles-acheminement-melangeur",
  imageAlt: "Installation of two automated augers above a mixer in a production room",
  crumbs,
  ctas: false,
})}

<section class="section">
  <div class="container contact-grid">
    <div>
      <ul class="info-list" data-stagger="0.08">
        <li class="info-item" data-reveal="up"><span class="feature-icon">${icon("pin")}</span><div><h3>Location</h3><address><a href="${mapsUrl()}" target="_blank" rel="noopener">${SITE.address.street}<br>${SITE.address.city}, Quebec ${SITE.address.postal}</a></address></div></li>
        ${SITE.phone ? `<li class="info-item" data-reveal="up"><span class="feature-icon">${icon("phone")}</span><div><h3>Phone</h3><p><a href="${telHref()}">${SITE.phone}</a></p></div></li>` : ""}
        <li class="info-item" data-reveal="up"><span class="feature-icon">${icon("mail")}</span><div><h3>Email</h3><p><a href="mailto:${SITE.email}">${SITE.email}</a><br><a href="mailto:${SITE.emailAlt}">${SITE.emailAlt}</a></p></div></li>
        <li class="info-item" data-reveal="up"><span class="feature-icon">${icon("clock")}</span><div><h3>Business hours</h3><p>${SITE.hours.daysEn}: ${SITE.hours.labelEn}<br><span style="color:var(--muted);font-weight:400">Saturday and Sunday: closed</span></p></div></li>
      </ul>
      <div class="map-frame" data-reveal="up">
        <iframe title="Map: ${SITE.name}, ${SITE.address.city}" src="https://maps.google.com/maps?q=${mapQuery}&z=14&hl=en&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>

    <div class="form-card" data-reveal="up">
      <h2 style="font-size:1.6rem">Write to us</h2>
      <p style="color:var(--muted)">We will get back to you as soon as possible.</p>
      <form id="form-contact" data-endpoint="${SITE.formEndpoint}" data-mailto="${SITE.email}" method="post" action="${SITE.formEndpoint.replace("/ajax", "")}">
        <input type="hidden" name="_subject" value="Nouveau message — site Web (anglais)">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_captcha" value="false">
        <input type="hidden" name="Langue" value="Anglais">
        <div class="hp" aria-hidden="true"><label>Do not fill <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-grid">
          <div class="field">
            <label for="c-nom">Name <span class="req">*</span></label>
            <input id="c-nom" name="Nom" type="text" required autocomplete="name">
            <p class="error">Please enter your name.</p>
          </div>
          <div class="field">
            <label for="c-tel">Phone</label>
            <input id="c-tel" name="Téléphone" type="tel" autocomplete="tel">
          </div>
          <div class="field full">
            <label for="c-mail">Email <span class="req">*</span></label>
            <input id="c-mail" name="email" type="email" required autocomplete="email">
            <p class="error">Please enter a valid email address.</p>
          </div>
          <div class="field full">
            <label for="c-msg">Message <span class="req">*</span></label>
            <textarea id="c-msg" name="Message" required></textarea>
            <p class="error">Please write your message.</p>
          </div>
          <div class="field full">
            <label class="consent"><input type="checkbox" name="Consentement" required> <span>I agree that Fidel Domotique may use this information to reply to me, in accordance with the <a href="/en/privacy-policy/" target="_blank">privacy policy</a>. <span class="req">*</span></span></label>
            <p class="error">Your consent is required.</p>
          </div>
        </div>
        <div class="step-actions" style="justify-content:flex-start">
          <button class="btn" type="submit">Send ${icon("arrow")}</button>
          <a class="btn btn--outline" href="/en/quote/">Detailed quote request</a>
        </div>
        <div class="form-alert" role="alert"></div>
      </form>
      <div class="form-status" role="status">
        ${icon("check")}
        <h2>Thank you for your message!</h2>
        <p class="lead">We will get back to you as soon as possible.</p>
      </div>
    </div>
  </div>
</section>
`;

export default {
  path,
  out: "en/contact/index.html",
  title: "Contact Us — Warden, Quebec | Fidel Domotique",
  description: `Contact Fidel Domotique: ${SITE.address.street}, ${SITE.address.city}, Quebec ${SITE.address.postal}. Open ${SITE.hours.daysEn.toLowerCase()}, ${SITE.hours.labelEn}. Write to us or request a quote.`,
  body,
  ld: [breadcrumbLd(crumbs), { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact — Fidel Domotique", url: SITE.url + path, inLanguage: "en-CA", about: { "@id": SITE.url + "/#entreprise" } }],
};
