import { img, icon, pageHero, ctaBand, breadcrumbLd, serviceLd } from "../../lib.mjs";

const lang = "en";
const path = "/en/ccm-services/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "C.C.M. Services", href: path }];

const services = [
  {
    icon: "alert",
    title: "Emergency SMS service",
    text: "When an anomaly is detected on an industrial installation, an SMS alert is automatically sent to police, security or emergency services. This enables a rapid response, limiting risks to people and to high-risk equipment.",
  },
  {
    icon: "report",
    title: "Automated reports",
    text: "Data collected in real time on production is automatically turned into clear, detailed reports. These reports let teams track performance, spot deviations and make better decisions, with no manual work.",
  },
  {
    icon: "mobile",
    title: "Remote control by SMS",
    text: "With Schneider Electric solutions, monitor and operate your industrial equipment directly by SMS. When needed, you can send commands remotely, receive machine status and act quickly, without an Internet connection, using just a mobile phone.",
  },
];

const body = `
${pageHero({
  lang,
  eyebrow: "Communication · Control · Machine",
  title: "C.C.M. Services: SMS alerts, reports and remote control",
  lead: "Drawing on our expertise in industrial automation and the integration of Schneider Electric programmable controllers, we offer custom SMS services for industry and critical environments.",
  image: "systeme-pompage-huiles-panneaux-controle",
  imageAlt: "Pumping system with connected control panels",
  crumbs,
  ctas: "ccm",
})}

<section class="section" aria-labelledby="usages-title">
  <div class="container split">
    <div>
      <p class="eyebrow" data-reveal="up">Applications</p>
      <h2 id="usages-title" class="split-words">Whether for…</h2>
      <ul class="checklist" data-stagger="0.08" style="margin-bottom:28px">
        <li data-reveal="up">Instant detection and transmission of alarms to emergency services</li>
        <li data-reveal="up">Automated opening and closing of sector doors</li>
        <li data-reveal="up">Real-time tracking of volumes (e.g. litres of canola oil)</li>
        <li data-reveal="up">Automated daily reports</li>
      </ul>
      <div class="callout" data-reveal="up">${icon("bell")}<p>Our solution lets controllers communicate by SMS with operators, technical teams and even <strong>911 services if needed</strong>, ensuring maximum responsiveness.</p></div>
      <p style="margin-top:22px" data-reveal="up">The possibilities are endless. Every automated process can become a source of real-time information by simple text message.</p>
    </div>
    <div class="media-frame media-frame--tall" data-reveal="zoom">${img("ecran-operateur-schneider-pompage-huile", "Schneider Electric operator interface for a canola oil pumping system", { sizes: "(max-width: 900px) 100vw, 45vw" })}</div>
  </div>
</section>

<section class="section section--dark" aria-labelledby="ccm-pillars">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Services</p>
      <h2 id="ccm-pillars" class="split-words">C.C.M. is our approach to smart automation</h2>
    </div>
    <div class="pillars" data-stagger="0.12">
      <article class="pillar" data-reveal="up"><span class="feature-icon" style="margin-bottom:18px">${icon("sms")}</span><h3>Communication</h3><p>Every controller, every sensor, every action can transmit clear information in real time — by SMS, local network or cloud system.</p></article>
      <article class="pillar" data-reveal="up"><span class="feature-icon" style="margin-bottom:18px">${icon("mobile")}</span><h3>Control</h3><p>With Schneider Electric integration, you operate your systems remotely, adjust settings and receive alerts without being on site.</p></article>
      <article class="pillar" data-reveal="up"><span class="feature-icon" style="margin-bottom:18px">${icon("panel")}</span><h3>Machine</h3><p>The heart of the system: connected, programmed and autonomous machines that execute, react and adapt to your environment.</p></article>
    </div>
    <p class="lead" style="margin-top:44px;max-width:60ch" data-reveal="up">C.C.M. turns a simple installation into a <strong>smart, responsive network</strong>, for more safety, performance and freedom.</p>
  </div>
</section>

<section class="section" aria-labelledby="types-title">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">With Schneider Electric</p>
      <h2 id="types-title" class="split-words">Our types of services</h2>
    </div>
    <div class="cols3" data-stagger="0.12">
      ${services.map((s) => `<div class="col-item" data-reveal="up"><span class="feature-icon">${icon(s.icon)}</span><h3>${s.title}</h3><p>${s.text}</p></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section--soft section--tight" aria-labelledby="ecran-title">
  <div class="container split">
    <div data-reveal="left">
      <p class="eyebrow">Real-world example</p>
      <h2 id="ecran-title">Production screen</h2>
      <p>Operator interface of a fully automated cake batter mould-filling system: multiple recipes, automated calibration and alarm history management. A project completed from A to Z by the Fidel Domotique team.</p>
      <a class="btn btn--outline" href="/en/projects/">See our projects ${icon("arrow")}</a>
    </div>
    <div class="media-frame media-frame--contain" data-reveal="right" style="padding:24px">${img("ecran-remplissage-moules-gateau", "Operator screen of an automated cake batter mould-filling system")}</div>
  </div>
</section>

${ctaBand({
  lang,
  title: "How do you start your C.C.M. installation?",
  lead: "Planning a new project? Our team is here to talk it over with you!",
  image: "panneau-controle-automate-interface-operateur",
  href: "/en/quote/?secteur=ccm",
})}
`;

export default {
  path,
  out: "en/ccm-services/index.html",
  title: "SMS Alerts and Remote Control | Fidel Domotique",
  description:
    "Emergency SMS alerts, automated production reports and remote control of your equipment by SMS with Schneider Electric programmable controllers.",
  body,
  ld: [
    breadcrumbLd(crumbs),
    serviceLd("SMS alerts and remote control (C.C.M.)", "Emergency SMS alerts, automated reports and remote control by SMS with Schneider Electric controllers.", path),
  ],
};
