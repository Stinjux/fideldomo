import { img, icon, ctaBand, logoBand, SITE } from "../../lib.mjs";

const lang = "en";

const cards = [
  { href: "/en/industrial/", img: "ligne-production-industrielle-convoyeur", title: "Industrial", wide: true,
    text: "Supervise your equipment, track your production and receive automated alerts. Optimize the performance of your facilities with robust, connected solutions." },
  { href: "/en/food-industry/", img: "silo-sucre-supplementaire-installation", title: "Food industry", wide: true,
    text: "Silo and tank management, ingredient conveying, dosing, clean rooms, ovens and conveyors." },
  { href: "/en/ccm-services/", img: "ecran-operateur-schneider-pompage-huile", title: "C.C.M. Services",
    text: "Receive real-time alerts and control your equipment remotely, by simple SMS." },
  { href: "/en/agricultural/", img: "vaches-ferme-laitiere-quebec", title: "Agricultural",
    text: "Automate your greenhouses, pumps, ventilation or irrigation systems. Receive reports and control your installations remotely." },
  { href: "/en/residential/", img: "maison-intelligente-cuisine-moderne", title: "Residential",
    text: "Lighting, doors, alarms, heating: everything is under control, even remotely." },
];

const showcase = [
  ["Food sector", "Automated pumping system for various vegetable oils, producing daily pumping reports", "pompes-diaphragme-huiles-vegetales-automatisees"],
  ["Food sector", "Complete installation of an auger with automated dosing to convey sugar from the silo to the production room", "silo-sucre-supplementaire-installation"],
  ["Food sector", "Installation and commissioning of 2 cake ovens with heat exhaust chimneys", "fours-industriels-gateaux-installation"],
  ["Multi-sector", "Fabrication of a control panel with programmable controller and operator interface", "panneau-controle-automate-programmable"],
  ["Environmental sector", "Automated ventilation and heating system for chemical treatment station fume hoods", "panneau-ventilation-chauffage-hottes"],
  ["Food sector", "Custom fabrication of a silo structure with a platform and stairs for safe employee access", "structure-silo-plateforme-sur-mesure"],
  ["Food sector", "Complete installation of two automated augers to convey dry ingredients from the silo to the mixer", "moteurs-vrilles-acheminement-melangeur"],
];

const steps = [
  ["Design", "Analysis of your needs and design of a custom system."],
  ["Fabrication", "Control panels, structures and equipment built by our team."],
  ["Installation", "Complete installation on your site."],
  ["Commissioning", "Programming, calibration and testing."],
  ["Remote monitoring", "Automated SMS alerts and reports."],
  ["Preventive maintenance", "A maintenance plan to prevent breakdowns and production stoppages."],
];

const body = `
<section class="hero">
  <div class="hero-media" data-parallax="0.18">${img("pompes-diaphragme-huiles-vegetales-automatisees", "Automated vegetable oil pumping system designed by Fidel Domotique", { eager: true, sizes: "100vw" })}</div>
  <div class="container">
    <div class="hero-grid hero-anim">
      <p class="eyebrow">Since ${SITE.founded} · ${SITE.address.city}, Quebec</p>
      <h1>Custom automation and home automation</h1>
      <p class="lead">Whatever your needs for smart systems, building electromechanics or machine communication, our team of specialists has the answer.</p>
      <div class="btn-row">
        <a class="btn" href="/en/quote/">Request a quote ${icon("arrow")}</a>
        <a class="btn btn--ghost" href="/en/projects/">See our projects</a>
      </div>
    </div>
  </div>
  <span class="hero-scroll" aria-hidden="true"></span>
</section>

${logoBand({ lang })}

<section class="section" id="a-propos" aria-labelledby="about-title">
  <div class="container split split--wide-text">
    <div>
      <h2 id="about-title" class="split-words">About us</h2>
      <div data-reveal="up">
        <p class="lead">Since 2014, Fidel Domotique has designed and built custom automated systems for the industrial, agricultural and residential sectors.</p>
        <p>Our qualified team handles every stage of your projects: from design to installation, through commissioning, remote monitoring and preventive maintenance.</p>
        <p><strong>Fidel Domotique means complete mastery of your systems — turnkey, smart and connected.</strong></p>
      </div>
      <div class="stats" data-stagger="0.1">
        <div class="stat" data-reveal="up"><b data-count="2014" data-from="1990">2014</b><span>Year founded</span></div>
        <div class="stat" data-reveal="up"><b><span data-count="20">20</span><sup>+</sup></b><span>Years of combined experience</span></div>
        <div class="stat" data-reveal="up"><b data-count="4">4</b><span>Sectors served</span></div>
      </div>
    </div>
    <div class="media-frame media-frame--tall" data-reveal="zoom">${img("panneau-controle-automate-programmable", "Control panel with programmable controller built by Fidel Domotique", { sizes: "(max-width: 900px) 100vw, 40vw" })}</div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="services-title">
  <div class="container">
    <div class="section-head">
      <h2 id="services-title" class="split-words">Our services</h2>
    </div>
    <div class="svc-grid" data-stagger="0.08">
      ${cards
        .map(
          (c) => `<article class="svc-card${c.wide ? " svc-card--wide" : ""}" data-reveal="up">
        <figure>${img(c.img, "", { sizes: c.wide ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 100vw, 33vw" })}</figure>
        <div class="svc-card-body"><h3>${c.title}</h3><p>${c.text}</p><a class="card-link stretched" href="${c.href}">Learn more ${icon("arrow")}</a></div>
      </article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ccm-title">
  <div class="container">
    <div class="section-head">
      <h2 id="ccm-title" class="split-words">Our approach: Communication, Control and Machine</h2>
    </div>
    <div class="cols3" data-stagger="0.12">
      <div class="col-item" data-reveal="up">
        <span class="feature-icon">${icon("sms")}</span>
        <h3>Communication</h3>
        <p>We set up systems that communicate with you in real time by SMS, generating automated reports (production summaries, alarm history, critical alerts) to keep you informed at all times.</p>
      </div>
      <div class="col-item" data-reveal="up">
        <span class="feature-icon">${icon("mobile")}</span>
        <h3>Control</h3>
        <p>We integrate solutions that let you control your buildings and industrial processes remotely, whether to open a door, start ventilation or monitor a liquid level.</p>
      </div>
      <div class="col-item" data-reveal="up">
        <span class="feature-icon">${icon("panel")}</span>
        <h3>Machine</h3>
        <p>We build and modernize machines, control panels, production lines, cold rooms and much more.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="process-title">
  <div class="container">
    <div class="section-head">
      <h2 id="process-title" class="split-words">From design to maintenance</h2>
    </div>
    <ol class="process">
      ${steps.map(([t, d], i) => `<li data-reveal="up" style="--d:${i * 0.08}s"><span class="process-num">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${d}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section class="section section--dark" aria-labelledby="realisations-title" data-showcase>
  <div class="container">
    <div class="head-row">
      <div class="section-head">
        <h2 id="realisations-title" class="split-words">Projects</h2>
      </div>
      <div class="showcase-nav" data-reveal="up">
        <button type="button" data-dir="-1" aria-label="Previous projects">${icon("arrowLeft")}</button>
        <button type="button" data-dir="1" aria-label="Next projects">${icon("arrow")}</button>
      </div>
    </div>
    <div class="showcase" tabindex="0" aria-label="Project carousel">
      ${showcase.map(([s, t, im], i) => `<article class="show-item" data-reveal="right" style="--d:${Math.min(i, 3) * 0.1}s"><figure>${img(im, t, { sizes: "380px" })}</figure><div class="show-text"><b>${s}</b>${t}</div></article>`).join("\n      ")}
    </div>
    <p style="margin-top:32px" data-reveal="up"><a class="btn" href="/en/projects/">See all projects ${icon("arrow")}</a></p>
  </div>
</section>

${ctaBand({
  lang,
  title: "Have a project in mind? Contact us and we’ll take care of everything!",
  lead: "From building custom structures to commissioning smart processes, you will only have one subcontractor to deal with.",
})}
`;

export default {
  path: "/en/",
  out: "en/index.html",
  title: "Custom Automation and Home Automation | Fidel Domotique",
  description:
    "Since 2014, Fidel Domotique has designed custom automated systems in Quebec: SMS alerts, control panels and electromechanics for industry, farms and homes.",
  body,
};
