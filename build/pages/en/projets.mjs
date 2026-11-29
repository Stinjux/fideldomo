import { img, icon, zoom, pageHero, ctaBand, trustSection, breadcrumbLd, SITE } from "../../lib.mjs";

const lang = "en";
const path = "/en/projects/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Projects", href: path }];

const SECTORS = { alimentaire: "Food sector", environnemental: "Environmental sector", multi: "Multi-sector" };

const projects = [
  { s: "alimentaire", t: "Automated vegetable oil pumping system", d: "Automated pumping system for various vegetable oils, producing daily pumping reports.", imgs: [
    ["pompes-diaphragme-huiles-vegetales-automatisees", "Row of diaphragm pumps for vegetable oils"],
    ["pompe-huile-vegetale-installation-industrielle", "Pump and control panel of the pumping system"],
    ["systeme-pompage-huiles-panneaux-controle", "Control panels of the oil pumping system"],
    ["collecteur-pompage-huiles-vegetales", "Manifold of the vegetable oil pumping system"],
    ["ecran-operateur-schneider-pompage-huile", "Schneider Electric operator screen of the pumping system"],
    ["ligne-pompage-automatisee-agroalimentaire", "Automated pumping line"],
  ] },
  { s: "alimentaire", t: "Fully automated cake batter mould filling", d: "Complete custom build of a cake batter mould-filling system with multiple recipes, automated calibration and alarm history management. A project completed from A to Z by the Fidel Domotique team.", contain: true, imgs: [
    ["ecran-remplissage-moules-gateau", "Production screen of the mould-filling system"],
  ] },
  { s: "alimentaire", t: "Installation of 2 cake ovens", d: "Installation and commissioning of 2 cake ovens with heat exhaust chimneys.", imgs: [
    ["fours-industriels-gateaux-installation", "Installed industrial cake ovens"],
    ["cheminees-extraction-fours-industriels", "Oven heat exhaust chimneys"],
    ["cheminees-toit-ventilateurs-extraction", "Chimney outlets on the roof"],
  ] },
  { s: "alimentaire", t: "Custom industrial kitchen", d: "Custom fabrication of an industrial kitchen.", imgs: [
    ["cuisine-industrielle-sur-mesure", "Custom-built industrial kitchen"],
  ] },
  { s: "alimentaire", t: "Sugar conveying auger with automated dosing", d: "Complete installation of an auger with automated dosing to convey sugar from the silo to the production room.", imgs: [
    ["vrille-acheminement-sucre-dosage", "Sugar conveying auger and scale"],
    ["panneau-controle-vrille-sucre", "Sugar auger control panel"],
    ["panneau-controle-vrille-dosage", "Dosing control panel"],
    ["silo-inox-vrille-acheminement", "Stainless steel silo connected to the auger"],
  ] },
  { s: "alimentaire", t: "Two automated augers for dry ingredients", d: "Complete installation of two automated augers to convey dry ingredients from the silo to the mixer in the production room.", imgs: [
    ["moteurs-vrilles-acheminement-melangeur", "Auger motors above the mixer"],
    ["moteurs-vrilles-ingredients-secs", "Dry ingredient auger motors"],
    ["vrilles-ingredients-secs-melangeur", "Dry ingredient augers and mixer"],
    ["silo-inox-entrepot-production", "Dry ingredient silo in the warehouse"],
    ["panneau-controle-automate-programmable", "Electrical panel with programmable controller"],
    ["panneau-electrique-vrilles-automatisees", "Electrical panel of the automated augers"],
    ["ecran-operateur-vrilles-ingredients", "Operator screen of the auger system"],
  ] },
  { s: "alimentaire", t: "Pneumatic bumper and hammer system", d: "Pneumatic bumper and hammer system to help dry ingredients flow through the conveying screw.", imgs: [
    ["controle-pneumatique-bumpers-marteaux", "Pneumatic control for bumpers and hammers"],
    ["silo-sucre-structure-acier", "Silo and steel structure"],
  ] },
  { s: "alimentaire", t: "Silo structure with platform and stairs", d: "Custom fabrication of a silo structure with a platform and stairs for safe employee access.", imgs: [
    ["structure-silo-plateforme-sur-mesure", "Custom-built silo structure"],
    ["escalier-acces-securitaire-silo", "Safe access stairs to the silo"],
    ["plateforme-escalier-silo-employes", "Platform and stairs for employees"],
    ["structure-silo-escalier-acces", "Silo structure and access stairs"],
  ] },
  { s: "alimentaire", t: "Additional sugar silo", d: "Installation of an additional sugar silo as part of our automated conveying auger system.", imgs: [
    ["silo-sucre-supplementaire-installation", "Additional sugar silo installed"],
    ["silo-sucre-sortie-vrille", "Silo outlet to the auger"],
    ["silo-sucre-base-acheminement", "Silo base and conveying system"],
    ["silo-sucre-vrille-automatisee", "Silo connected to the automated auger"],
  ] },
  { s: "alimentaire", t: "Freezer door repair", d: "Replacement of weatherstripping and heating cable on a sliding freezer door.", imgs: [
    ["porte-coulissante-congelateur-reparation", "Industrial sliding freezer door"],
    ["porte-congelateur-industriel-coupe-froid", "Freezer door weatherstripping"],
  ] },
  { s: "environnemental", t: "Automated ventilation and heating for fume hoods", d: "Automated ventilation and heating system for chemical treatment station fume hoods.", imgs: [
    ["panneau-ventilation-chauffage-hottes", "Ventilation and heating control panel"],
    ["ventilation-hotte-traitement-chimique", "Treatment station air intake"],
    ["ventilation-controlee-batiment", "Controlled ventilation grille"],
    ["panneau-controle-ventilation-automatise", "Inside the automated ventilation panel"],
    ["porte-ventilation-batiment-industriel", "Building door and ventilation"],
    ["fournaises-gaz-conduits-ventilation", "Gas furnaces and ventilation ducts"],
    ["ventilation-exterieure-batiment", "Exterior ventilation outlets"],
    ["ventilation-facade-batiment-industriel", "Building façade and ventilation"],
  ] },
  { s: "environnemental", t: "Grounding monitoring", d: "Monitoring system for the building’s grounding circuit before and during the pumping of flammable products.", imgs: [
    ["panneau-surveillance-mise-a-la-terre", "Grounding monitoring panel"],
    ["interieur-panneau-surveillance-mise-a-la-terre", "Inside the monitoring panel"],
    ["electrovalve-frl-air-comprime", "Solenoid valve and compressed air FRL"],
  ] },
  { s: "multi", t: "Custom pneumatic controls", d: "Design and fabrication of custom pneumatic controls.", imgs: [
    ["controle-pneumatique-sur-mesure", "Custom-built pneumatic control"],
    ["controle-pneumatique-bumpers-marteaux", "Pneumatic control panel"],
  ] },
  { s: "multi", t: "Gas furnaces and ventilation ducts", d: "Installation of gas furnaces and custom fabrication of ventilation duct systems.", imgs: [
    ["fournaises-gaz-conduits-ventilation", "Gas furnaces and ventilation ducts"],
  ] },
  { s: "multi", t: "Diaphragm pump and plumbing", d: "Installation of a diaphragm pump and plumbing circuit.", imgs: [
    ["pompe-diaphragme-plomberie-inox", "Diaphragm pump and stainless steel plumbing"],
    ["pompes-diaphragme-huiles-vegetales-automatisees", "Installed diaphragm pumps"],
  ] },
  { s: "multi", t: "Control panel with programmable controller", d: "Fabrication of a control panel with programmable controller and operator interface.", imgs: [
    ["panneau-controle-automate-interface-operateur", "Control panel with controller and operator interface"],
  ] },
  { s: "multi", t: "Compressed air systems", d: "Installation of compressed air systems.", imgs: [
    ["circuit-air-comprime-industriel", "Industrial compressed air system"],
  ] },
  { s: "multi alimentaire", t: "Turnkey sinks and plumbing", d: "Turnkey installation of sinks and plumbing.", imgs: [
    ["plan-eau-reception-expedition", "Wash station in the shipping and receiving area"],
    ["plan-eau-lavage-salle-production", "Wash station in a production room"],
    ["evier-plomberie-salle-production", "Sink and plumbing in a production room"],
  ] },
  { s: "multi", t: "Silo maintenance", d: "Maintenance of various silos and fabrication of custom supply systems.", imgs: [
    ["maintenance-silo-systeme-approvisionnement", "Silo maintenance and supply system"],
    ["silo-sucre-supplementaire-installation", "Silo and supply system"],
  ] },
];

const card = (p, i) => {
  const g = "p" + i;
  const [first, ...rest] = p.imgs;
  const sectorLabel = SECTORS[p.s.split(" ")[0]];
  return `<article class="project" data-reveal="up" data-sector="${p.s}">
        ${zoom(first[0], first[1], {
          lang,
          cls: "project-main",
          group: g,
          caption: p.d,
          inner:
            img(first[0], first[1], { sizes: "(max-width: 760px) 100vw, 33vw", style: p.contain ? "object-fit:contain;background:#fff;padding:12px" : "" }) +
            `<span class="project-sector">${sectorLabel}</span>` +
            (p.imgs.length > 1 ? `<span class="project-count">${icon("images")}${p.imgs.length} photos</span>` : ""),
        })}
        <div class="project-body"><h3>${p.t}</h3><p>${p.d}</p></div>
        ${rest.length ? `<div class="thumbs">${rest.slice(0, 5).map(([s, a]) => zoom(s, a, { lang, group: g, caption: p.d, inner: img(s, a, { sizes: "60px" }) })).join("")}${rest.slice(5).map(([s, a]) => zoom(s, a, { lang, group: g, caption: p.d, inner: "", attrs: " hidden" })).join("")}</div>` : ""}
      </article>`;
};

const body = `
${pageHero({
  lang,
  eyebrow: "Portfolio",
  title: "Projects",
  lead: "Systems designed, built, installed and commissioned by the Fidel Domotique team in the food, environmental and industrial sectors.",
  image: "silo-inox-vrille-acheminement",
  imageAlt: "Stainless steel silo with conveying auger",
  crumbs,
  secondary: false,
})}

<section class="section" aria-labelledby="proj-title">
  <div class="container">
    <h2 id="proj-title" class="sr-only">Project list</h2>
    <div class="filters" role="group" aria-label="Filter projects by sector" data-reveal="up">
      <button class="filter-btn" type="button" data-filter="tous" aria-pressed="true">All projects (${projects.length})</button>
      <button class="filter-btn" type="button" data-filter="alimentaire" aria-pressed="false">Food sector</button>
      <button class="filter-btn" type="button" data-filter="environnemental" aria-pressed="false">Environmental sector</button>
      <button class="filter-btn" type="button" data-filter="multi" aria-pressed="false">Multi-sector</button>
    </div>
    <div class="projects" data-stagger="0.06">
      ${projects.map(card).join("\n      ")}
    </div>
  </div>
</section>

${trustSection(lang)}

${ctaBand({
  lang,
  title: "Have a project in mind?",
  lead: "Contact us and we’ll take care of everything!",
  image: "pompes-diaphragme-huiles-vegetales-automatisees",
})}
`;

export default {
  path,
  out: "en/projects/index.html",
  title: "Projects | Fidel Domotique",
  description:
    "Automated oil pumping, sugar conveying augers, custom silos, industrial ovens, automated ventilation and control panels built by our team in Quebec.",
  body,
  ld: [
    breadcrumbLd(crumbs),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Projects completed by Fidel Domotique",
      url: SITE.url + path,
      inLanguage: "en-CA",
      about: { "@id": SITE.url + "/#entreprise" },
    },
  ],
};
