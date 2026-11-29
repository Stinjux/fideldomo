import { img, zoom, pageHero, featureList, ctaBand, breadcrumbLd, serviceLd } from "../../lib.mjs";

const lang = "en";
const path = "/en/agricultural/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Agricultural", href: path }];

const items = [
  ["sms", "Automated SMS reports and alerts"],
  ["cpu", "Design of custom automated systems"],
  ["panel", "Control panel manufacturing and modernization"],
  ["db", "Data acquisition systems"],
  ["beaker", "Biotechnology instrumentation"],
  ["wind", "Installation of ventilation and air control equipment (HVAC)"],
  ["gauge", "Compressed air system installation"],
  ["bolt", "Building electromechanics"],
  ["leaf", "Controlled environments"],
  ["silo", "Silo maintenance"],
  ["drop", "Maintenance of vacuum systems and solenoid valves"],
  ["clock", "Preventive maintenance planning"],
];

const benefits = [
  "Round-the-clock monitoring for your animals",
  "Manage all of your farm’s functions from a single place",
  "All important data is available by email or text message",
  "Save a lot of time in your operations",
  "You will need less labour to carry out your activities",
  "Be notified instantly when an alarm goes off, wherever you are, thanks to our SMS alert system",
];

const body = `
${pageHero({
  lang,
  eyebrow: "Agricultural service",
  title: "Give your animals the very best",
  lead: "Automate your greenhouses, pumps, ventilation or irrigation systems. Receive reports and control your installations remotely, by simple SMS.",
  image: "animaux-de-ferme-automatisation-agricole",
  imageAlt: "Farm animals in an agricultural building",
  crumbs,
  ctas: "agricole",
})}

<section class="section" aria-labelledby="agri-why">
  <div class="container split">
    <div>
      <p class="eyebrow" data-reveal="up">Animal health and safety</p>
      <h2 id="agri-why" class="split-words">Our agricultural systems</h2>
      <p data-reveal="up">Our systems for the agricultural sector put the health and safety of animals first. They also help you track the data you need, and the system notifies you on your mobile phone as soon as an alarm is triggered. Here is what else our turnkey systems can bring you:</p>
      <ul class="checklist" data-stagger="0.08">
        ${benefits.map((b) => `<li data-reveal="up">${b}</li>`).join("\n        ")}
      </ul>
    </div>
    <div class="media-stack" data-reveal="zoom">
      <div class="media-frame media-frame--tall">${img("vaches-ferme-laitiere-quebec", "Cows grazing on a dairy farm", { sizes: "(max-width: 900px) 100vw, 45vw" })}</div>
      <div class="media-frame" data-parallax="0.08">${img("ventilateurs-extraction-batiment-agricole", "Exhaust fans in an agricultural building", { sizes: "(max-width: 900px) 50vw, 20vw" })}</div>
    </div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="agri-services">
  <div class="container">
    <div class="section-head">
      <h2 id="agri-services" class="split-words">Our agricultural services</h2>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--tight" aria-label="Agricultural gallery">
  <div class="container">
    <div class="mosaic" data-stagger="0.08">
      ${zoom("electromecanique-batiment-agricole", "Electromechanics in an agricultural building", { lang, cls: "wide", group: "agri", attrs: ' data-reveal="up"' })}
      ${zoom("ventilateurs-extraction-batiment-agricole", "Exhaust fans installed in a building", { lang, group: "agri", attrs: ' data-reveal="up"' })}
      ${zoom("ventilation-controlee-batiment", "Air intake for a building’s controlled ventilation", { lang, group: "agri", attrs: ' data-reveal="up"' })}
    </div>
  </div>
</section>

${ctaBand({
  lang,
  title: "Let’s give agriculture a new look.",
  lead: "Contact us now to automate your buildings and receive your alerts, wherever you are.",
  image: "vaches-ferme-laitiere-quebec",
  href: "/en/quote/?secteur=agricole",
})}
`;

export default {
  path,
  out: "en/agricultural/index.html",
  title: "Farm Automation and SMS Alerts | Fidel Domotique",
  description:
    "Ventilation and air control, SMS alerts, data acquisition and silo maintenance: turnkey systems that keep your animals healthy and safe.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Agricultural automation", "Automated systems for farms: ventilation, SMS alerts, data acquisition and silo maintenance.", path)],
};
