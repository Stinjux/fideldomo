import { img, icon, zoom, pageHero, featureList, ctaBand, trustSection, breadcrumbLd, serviceLd } from "../../lib.mjs";

const lang = "en";
const path = "/en/industrial/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Industrial", href: path }];

const items = [
  ["sms", "SMS alerts and reports sent to your mobile phone"],
  ["cpu", "Design and manufacturing of custom automated systems"],
  ["panel", "Control panel manufacturing and modernization"],
  ["wrench", "Industrial equipment troubleshooting"],
  ["clock", "Preventive maintenance planning"],
  ["db", "Data acquisition systems"],
  ["report", "Automated reports: production summaries, alarm history and preventive maintenance plans"],
  ["shield", "Process safety optimization (protective guards, intrusion sensors, light curtains, etc.)"],
  ["bolt", "Building electromechanics"],
  ["gauge", "Compressed air system installation"],
  ["snow", "Custom-built cold rooms"],
  ["drop", "Maintenance of vacuum systems, pumps and solenoid valves"],
];

const rows = [
  {
    img: "ecran-operateur-schneider-pompage-huile",
    alt: "Operator interface of an automated oil pumping system",
    eyebrow: "Turnkey",
    title: "Turnkey project management",
    text: "Our specialty is the design of custom, turnkey systems. Our systems are built to simplify your operations by letting you control everything from a single place. Whatever your project, we will go above and beyond for your complete satisfaction.",
  },
  {
    img: "systeme-pompage-huiles-panneaux-controle",
    alt: "Oil pumping system with control panels and data acquisition",
    eyebrow: "Real-time data",
    title: "Continuous operations monitoring",
    text: "Thanks to the great versatility of our systems, all kinds of data can be acquired, and a variable can even be displayed on a real-time chart directly on the operator interface. Our systems can also send you this data as tables to produce production reports. Preventive maintenance has never been easier to organize: our systems monitor your machines and notify you (by email or SMS) when preventive maintenance is due on your equipment.",
  },
  {
    img: "vehicule-service-fidel-domotique",
    alt: "Fidel Domotique service vehicle",
    eyebrow: "Commitment",
    title: "Outstanding quality of service",
    text: "The Fidel Domotique team makes sure to meet all of its clients’ needs. Their satisfaction gives meaning to our work. We are always attentive to our clients and available in case of emergency. On request, we can set up a preventive maintenance plan for your processes or our systems to help you avoid breakdowns, and therefore production downtime.",
  },
];

const body = `
${pageHero({
  lang,
  eyebrow: "Expertise in clean processes: agri-food and biotechnology",
  title: "Custom industrial automation and electromechanics",
  lead: "Our team is made up of qualified people, including industrial mechanics, electromechanics, industrial electronics technicians and a biotechnology engineer.",
  image: "ligne-production-industrielle-convoyeur",
  imageAlt: "Automated industrial production line",
  crumbs,
  ctas: "industriel",
})}

<section class="section" aria-labelledby="ind-services">
  <div class="container">
    <div class="split" style="margin-bottom:56px">
      <div>
        <h2 id="ind-services" class="split-words">A wide range of services for industry</h2>
        <p class="lead" data-reveal="up">We offer a wide range of services to our industrial clients, from designing a control panel to maintaining your equipment.</p>
      </div>
      <div class="mosaic" style="grid-auto-rows:160px" data-stagger="0.1">
        ${zoom("ligne-pompage-automatisee-agroalimentaire", "Automated pumping line in an agri-food plant", { lang, cls: "tall", group: "ind", attrs: ' data-reveal="zoom"' })}
        ${zoom("pompe-huile-vegetale-installation-industrielle", "Industrial pump installation", { lang, cls: "tall", group: "ind", attrs: ' data-reveal="zoom"' })}
        ${zoom("panneau-controle-automate-interface-operateur", "Control panel with programmable controller and operator interface", { lang, group: "ind", attrs: ' data-reveal="zoom"' })}
        ${zoom("circuit-air-comprime-industriel", "Industrial compressed air system installation", { lang, group: "ind", attrs: ' data-reveal="zoom"' })}
      </div>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--soft" aria-label="Our commitment">
  <div class="container rows">
    ${rows
      .map(
        (r, i) => `<div class="split${i % 2 ? " split--reverse" : ""}">
      <div class="media-frame media-frame--wide" data-reveal="wipe">${img(r.img, r.alt, { sizes: "(max-width: 900px) 100vw, 50vw" })}</div>
      <div class="row-text" data-reveal="up">
        <p class="eyebrow">${r.eyebrow}</p>
        <h2>${r.title}</h2>
        <p>${r.text}</p>
      </div>
    </div>`
      )
      .join("\n    ")}
  </div>
</section>

${trustSection(lang)}

${ctaBand({
  lang,
  title: "Modernizing your production line equipment",
  lead: "Contact us now! We will assess your equipment and propose a solution suited to your processes.",
  image: "ligne-production-industrielle-convoyeur",
  href: "/en/quote/?secteur=industriel",
})}
`;

export default {
  path,
  out: "en/industrial/index.html",
  title: "Custom Industrial Automation | Fidel Domotique",
  description:
    "Automated systems, control panels, data acquisition, preventive maintenance, cold rooms and building electromechanics for industry in Quebec.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Industrial automation", "Design and manufacturing of automated systems, control panels, data acquisition and preventive maintenance.", path)],
};
