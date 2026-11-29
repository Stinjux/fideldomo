import { pageHero, breadcrumbLd, SITE, fullAddress } from "../../lib.mjs";

const lang = "en";
const path = "/en/privacy-policy/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Privacy policy", href: path }];
const updated = "November 29, 2026";

const body = `
${pageHero({
  lang,
  eyebrow: "Protection of personal information",
  title: "Privacy policy",
  lead: `Last updated: ${updated}`,
  image: "panneau-surveillance-mise-a-la-terre",
  imageAlt: "",
  crumbs,
  ctas: false,
})}

<section class="section">
  <div class="container prose">
    <p>${SITE.name} attaches great importance to protecting your personal information. This policy explains what information we collect through our website, why we collect it and how we protect it, in accordance with Quebec’s <em>Act respecting the protection of personal information in the private sector</em>.</p>
    <p>In the event of any discrepancy between this English version and the <a href="/politique-de-confidentialite/" lang="fr-CA" hreflang="fr-CA">French version</a>, the French version prevails.</p>

    <h2>Information collected</h2>
    <p>We only collect the information you voluntarily provide through our contact and quote forms:</p>
    <ul>
      <li>name, company, email address and phone number;</li>
      <li>project city and description of your needs;</li>
      <li>communication preferences.</li>
    </ul>
    <p>Our website uses no advertising cookies or tracking tools. Fonts are hosted on our own server.</p>

    <h2>Purposes of collection</h2>
    <p>Your information is used solely to respond to your request, prepare a quote and follow up on your project. It is never sold or rented.</p>

    <h2>Consent</h2>
    <p>By checking the consent box before submitting a form, you agree to our use of your information for the purposes described above. You may withdraw your consent at any time by writing to us.</p>

    <h2>Disclosure to third parties</h2>
    <p>To deliver form submissions to our mailbox, we use the FormSubmit service. The map on the Contact page is provided by Google Maps, which may set its own cookies when displayed. These providers may process data outside Quebec. No other third party has access to your information.</p>

    <h2>Retention and security</h2>
    <p>Your information is kept only as long as needed to process your request and follow up on your project, then securely destroyed. Access is limited to team members who need it.</p>

    <h2>Your rights</h2>
    <p>You may at any time request access to your personal information, its correction or its deletion.</p>

    <h2>Person in charge of the protection of personal information</h2>
    <p>For any question or request regarding your personal information, contact ${SITE.name}’s person in charge of the protection of personal information:</p>
    <p><strong>${SITE.name}</strong><br>${fullAddress("en")}<br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
  </div>
</section>
`;

export default {
  path,
  out: "en/privacy-policy/index.html",
  title: "Privacy Policy | Fidel Domotique",
  description: "How Fidel Domotique collects, uses and protects your personal information, in accordance with Quebec law.",
  body,
  ld: [breadcrumbLd(crumbs)],
};
