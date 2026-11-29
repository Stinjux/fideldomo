import { img, icon, zoom, pageHero, featureList, ctaBand, breadcrumbLd, serviceLd } from "../../lib.mjs";

const lang = "en";
const path = "/en/food-industry/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Food industry", href: path }];

const items = [
  ["silo", "Silo and tank management"],
  ["shield", "Clean room construction"],
  ["factory", "Dry or liquid ingredient conveying systems"],
  ["beaker", "Dosing management"],
  ["box", "Food product packaging solutions"],
  ["db", "Data acquisition"],
  ["report", "Production report generation and delivery"],
  ["wrench", "Conveyor maintenance and repair"],
  ["snow", "Industrial freezer door repair"],
  ["layers", "Custom storage spaces (racking or mezzanine)"],
  ["lock", "Installation of various safety guards"],
  ["flame", "Industrial oven replacement and maintenance"],
  ["bolt", "Building electromechanics"],
  ["wind", "Custom HVAC system installation"],
  ["refresh", "Industrial equipment retrofits"],
];

const projects = [
  { t: "Dismantling of 2 industrial ovens for relocation, followed by their rebuilding and installation with chimneys and 2 exhaust fans", imgs: [["fours-industriels-gateaux-installation", "Reinstalled industrial ovens"], ["cheminees-extraction-fours-industriels", "Industrial oven exhaust chimneys"], ["cheminees-fours-industriels-toiture", "Chimneys and exhaust fans on the roof"]] },
  { t: "Sugar conveying auger system from the silo to the production room, with scale and programmed dosing", imgs: [["vrille-acheminement-sucre-dosage", "Sugar conveying auger with programmed dosing"], ["panneau-controle-vrille-sucre", "Sugar auger control panel"]] },
  { t: "Installation of wash stations in a food production room", imgs: [["plan-eau-lavage-salle-production", "Wash station in a production room"], ["evier-plomberie-salle-production", "Sink and plumbing in a production room"]] },
  { t: "Installation of a wash station for cleaning the shipping and receiving area", imgs: [["plan-eau-reception-expedition", "Wash station in the shipping and receiving area"]] },
  { t: "Replacement of weatherstripping and heating cable on a sliding freezer door", imgs: [["porte-coulissante-congelateur-reparation", "Industrial sliding freezer door"], ["porte-congelateur-industriel-coupe-froid", "Freezer door weatherstripping replacement"]] },
  { t: "Installation of an additional sugar silo as part of our automated conveying auger system", imgs: [["silo-sucre-supplementaire-installation", "Additional sugar silo with access stairs"], ["silo-sucre-vrille-automatisee", "Silo base connected to the automated auger"]] },
];

const body = `
${pageHero({
  lang,
  eyebrow: "Food industry",
  title: "We have strong expertise in food production",
  lead: "With over 20 years of combined experience, the Fidel Domotique team is your asset for completing all your custom projects in this sector. We will find the best solution for your needs, whatever your processes.",
  image: "silo-sucre-vrille-automatisee",
  imageAlt: "Sugar silo connected to an automated conveying auger",
  crumbs,
  ctas: "alimentaire",
})}

<section class="section" aria-labelledby="ali-services">
  <div class="container">
    <div class="section-head">
      <h2 id="ali-services" class="split-words">Our food production services</h2>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--soft" aria-labelledby="ali-ecoute">
  <div class="container split">
    <div class="media-stack" data-reveal="zoom">
      <div class="media-frame media-frame--tall">${img("silo-sucre-supplementaire-installation", "Sugar silo installation with stairs and platform", { sizes: "(max-width: 900px) 100vw, 45vw" })}</div>
      <div class="media-frame" data-parallax="0.08">${img("vrilles-ingredients-secs-melangeur", "Dry ingredient augers above the mixer", { sizes: "(max-width: 900px) 50vw, 20vw" })}</div>
    </div>
    <div>
      <p class="eyebrow" data-reveal="up">Fidel Domotique: attentive to your needs</p>
      <h2 id="ali-ecoute" class="split-words">Have a project in mind? Contact us and we’ll take care of everything!</h2>
      <p data-reveal="up">Our team is qualified to carry out every task involved in industrial projects in the food sector. From building custom structures to commissioning smart processes, you will only have one subcontractor to deal with. This will let you achieve considerable savings on these projects.</p>
      <div class="btn-row" data-reveal="up"><a class="btn" href="/en/quote/?secteur=alimentaire">Request a quote ${icon("arrow")}</a></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ali-projets">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow" data-reveal="up">Projects</p>
      <h2 id="ali-projets" class="split-words">Some projects completed by our team in the food sector</h2>
    </div>
    <div class="projects" data-stagger="0.08">
      ${projects
        .map((p, i) => {
          const g = "ali" + i;
          const [first, ...rest] = p.imgs;
          return `<article class="project" data-reveal="up">
        ${zoom(first[0], first[1], { lang, cls: "project-main", group: g, caption: p.t, inner: img(first[0], first[1], { sizes: "(max-width: 760px) 100vw, 33vw" }) + (p.imgs.length > 1 ? `<span class="project-count">${icon("images")}${p.imgs.length} photos</span>` : "") })}
        <div class="project-body"><p style="color:var(--ink);font-weight:550">${p.t}</p></div>
        ${rest.length ? `<div class="thumbs">${rest.map(([s, a]) => zoom(s, a, { lang, group: g, caption: p.t, inner: img(s, a, { sizes: "60px" }) })).join("")}</div>` : ""}
      </article>`;
        })
        .join("\n      ")}
    </div>
  </div>
</section>

${ctaBand({
  lang,
  title: "Specialized food processes, process modernization, clean room construction, equipment installation…",
  lead: "Feel free to contact us to request a quote for your project.",
  image: "silo-sucre-supplementaire-installation",
  href: "/en/quote/?secteur=alimentaire",
})}
`;

export default {
  path,
  out: "en/food-industry/index.html",
  title: "Food Industry Projects | Fidel Domotique",
  description:
    "Silos, conveying augers, dosing, clean rooms, ovens and conveyors: turnkey food production projects with a single subcontractor, in Quebec.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Food industry projects", "Silo management, ingredient conveying, dosing, clean rooms, industrial ovens and conveyors.", path)],
};
