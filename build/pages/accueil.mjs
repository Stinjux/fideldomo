import { img, icon, ctaBand, logoBand, SITE } from "../lib.mjs";

const cards = [
  { href: "/industriel/", img: "ligne-production-industrielle-convoyeur", title: "Industriel", wide: true,
    text: "Supervisez vos équipements, suivez vos productions, recevez des alertes automatisées. Optimisez la performance de vos installations grâce à des solutions robustes et connectées." },
  { href: "/industries-alimentaires/", img: "silo-sucre-supplementaire-installation", title: "Industries alimentaires", wide: true,
    text: "Gestion des silos et réservoirs, acheminement d’ingrédients, dosage, salles blanches, fours et convoyeurs." },
  { href: "/services-ccm/", img: "ecran-operateur-schneider-pompage-huile", title: "Services C.C.M.",
    text: "Recevez des alertes en temps réel et contrôlez vos équipements à distance, par simple SMS." },
  { href: "/agricole/", img: "vaches-ferme-laitiere-quebec", title: "Agricole",
    text: "Automatisez vos serres, pompes, systèmes de ventilation ou d’irrigation. Recevez des rapports et contrôlez vos installations à distance." },
  { href: "/residentiel/", img: "maison-intelligente-cuisine-moderne", title: "Résidentiel",
    text: "Éclairage, portes, alarmes, chauffage : tout est sous contrôle, même à distance." },
];

const showcase = [
  ["Secteur alimentaire", "Système de pompage de différentes huiles végétales automatisé produisant des rapports de pompage journaliers", "pompes-diaphragme-huiles-vegetales-automatisees"],
  ["Secteur alimentaire", "Installation complète d’une vrille avec dosage automatisé servant à acheminer du sucre du silo jusqu’à la salle de production", "silo-sucre-supplementaire-installation"],
  ["Secteur alimentaire", "Installation et mise en service de 2 fours à gâteaux avec cheminées extractrices de chaleur", "fours-industriels-gateaux-installation"],
  ["Multi-secteurs", "Fabrication de panneau de contrôle avec automate programmable et interface opérateur", "panneau-controle-automate-programmable"],
  ["Secteur environnemental", "Système de ventilation et chauffage automatisé pour hottes de stations de traitement de produits chimiques", "panneau-ventilation-chauffage-hottes"],
  ["Secteur alimentaire", "Fabrication sur mesure d’une structure servant de silo avec plateforme et escalier pour un accès sécuritaire pour les employés", "structure-silo-plateforme-sur-mesure"],
  ["Secteur alimentaire", "Installation complète de deux vrilles automatisées servant à acheminer des ingrédients secs du silo jusqu’au mélangeur", "moteurs-vrilles-acheminement-melangeur"],
];

const steps = [
  ["Conception", "Analyse de vos besoins et conception d’un système sur mesure."],
  ["Fabrication", "Panneaux de contrôle, structures et équipements fabriqués par notre équipe."],
  ["Installation", "Installation complète sur votre site."],
  ["Mise en service", "Programmation, calibration et essais."],
  ["Suivi à distance", "Alertes SMS et rapports automatisés."],
  ["Maintenance préventive", "Un plan d’entretien pour éviter les bris et les arrêts de production."],
];

const body = `
<section class="hero">
  <div class="hero-media" data-parallax="0.18">${img("pompes-diaphragme-huiles-vegetales-automatisees", "Système de pompage d’huiles végétales automatisé conçu par Fidel Domotique", { eager: true, sizes: "100vw" })}</div>
  <div class="container">
    <div class="hero-grid hero-anim">
      <p class="eyebrow">Depuis ${SITE.founded} · ${SITE.address.city} (Québec)</p>
      <h1>Automatisation et domotique sur mesure</h1>
      <p class="lead">Quels que soient vos besoins en lien avec des systèmes intelligents, de l’électromécanique de bâtiment ou de la communication avec des machines, notre équipe de spécialistes saura y répondre.</p>
      <div class="btn-row">
        <a class="btn" href="/soumission/">Demander une soumission ${icon("arrow")}</a>
        <a class="btn btn--ghost" href="/projets-realises/">Voir nos réalisations</a>
      </div>
    </div>
  </div>
  <span class="hero-scroll" aria-hidden="true"></span>
</section>

${logoBand()}

<section class="section" id="a-propos" aria-labelledby="about-title">
  <div class="container split split--wide-text">
    <div>
      <h2 id="about-title" class="split-words">Qui sommes-nous ?</h2>
      <div data-reveal="up">
        <p class="lead">Depuis 2014, Fidel Domotique conçoit et réalise des systèmes automatisés sur mesure pour les secteurs industriel, agricole et résidentiel.</p>
        <p>Notre équipe qualifiée prend en charge chaque étape de vos projets : de la conception à l’installation, jusqu’à la mise en service, le suivi à distance et la maintenance préventive.</p>
        <p><strong>Fidel Domotique, c’est la maîtrise complète de vos systèmes — clés en main, intelligents et connectés.</strong></p>
      </div>
      <div class="stats" data-stagger="0.1">
        <div class="stat" data-reveal="up"><b data-count="2014" data-from="1990">2014</b><span>Année de fondation</span></div>
        <div class="stat" data-reveal="up"><b><span data-count="20">20</span><sup>+</sup></b><span>Années d’expérience cumulée</span></div>
        <div class="stat" data-reveal="up"><b data-count="4">4</b><span>Secteurs desservis</span></div>
      </div>
    </div>
    <div class="media-frame media-frame--tall" data-reveal="zoom">${img("panneau-controle-automate-programmable", "Panneau de contrôle avec automate programmable fabriqué par Fidel Domotique", { sizes: "(max-width: 900px) 100vw, 40vw" })}</div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="services-title">
  <div class="container">
    <div class="section-head">
      <h2 id="services-title" class="split-words">Nos services</h2>
    </div>
    <div class="svc-grid" data-stagger="0.08">
      ${cards
        .map(
          (c) => `<article class="svc-card${c.wide ? " svc-card--wide" : ""}" data-reveal="up">
        <figure>${img(c.img, "", { sizes: c.wide ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 100vw, 33vw" })}</figure>
        <div class="svc-card-body"><h3>${c.title}</h3><p>${c.text}</p><a class="card-link stretched" href="${c.href}">En savoir plus ${icon("arrow")}</a></div>
      </article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ccm-title">
  <div class="container">
    <div class="section-head">
      <h2 id="ccm-title" class="split-words">Notre approche : Communication, Contrôle et Machine</h2>
    </div>
    <div class="cols3" data-stagger="0.12">
      <div class="col-item" data-reveal="up">
        <span class="feature-icon">${icon("sms")}</span>
        <h3>Communication</h3>
        <p>Nous mettons en place des systèmes capables de communiquer en temps réel avec vous par SMS, générant des rapports automatisés (bilan de production, historique des alarmes, alertes critiques) pour vous garder informé à chaque instant.</p>
      </div>
      <div class="col-item" data-reveal="up">
        <span class="feature-icon">${icon("mobile")}</span>
        <h3>Contrôle</h3>
        <p>Nous intégrons des solutions qui vous permettent de contrôler vos bâtiments et procédés industriels à distance, que ce soit pour ouvrir une porte, déclencher une ventilation ou surveiller un niveau de liquide.</p>
      </div>
      <div class="col-item" data-reveal="up">
        <span class="feature-icon">${icon("panel")}</span>
        <h3>Machine</h3>
        <p>Nous construisons et modernisons des machines, des panneaux de contrôle, des lignes de production, des chambres froides et bien plus.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft" aria-labelledby="process-title">
  <div class="container">
    <div class="section-head">
      <h2 id="process-title" class="split-words">De la conception à la maintenance</h2>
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
        <h2 id="realisations-title" class="split-words">Projets réalisés</h2>
      </div>
      <div class="showcase-nav" data-reveal="up">
        <button type="button" data-dir="-1" aria-label="Projets précédents">${icon("arrowLeft")}</button>
        <button type="button" data-dir="1" aria-label="Projets suivants">${icon("arrow")}</button>
      </div>
    </div>
    <div class="showcase" tabindex="0" aria-label="Carrousel de projets">
      ${showcase.map(([s, t, im], i) => `<article class="show-item" data-reveal="right" style="--d:${Math.min(i, 3) * 0.1}s"><figure>${img(im, t, { sizes: "380px" })}</figure><div class="show-text"><b>${s}</b>${t}</div></article>`).join("\n      ")}
    </div>
    <p style="margin-top:32px" data-reveal="up"><a class="btn" href="/projets-realises/">Voir tous les projets ${icon("arrow")}</a></p>
  </div>
</section>

${ctaBand({
  title: "Vous avez un projet en tête ? Contactez-nous et on s’occupe de tout !",
  lead: "De la fabrication de structures sur mesure jusqu’à la mise en service de procédés intelligents, vous n’aurez qu’un seul sous-traitant à contacter.",
})}
`;

export default {
  path: "/",
  out: "index.html",
  title: "Automatisation et domotique sur mesure | Fidel Domotique",
  description:
    "Depuis 2014, Fidel Domotique conçoit des systèmes automatisés sur mesure : alertes SMS, panneaux de contrôle, électromécanique. Industriel, agricole, résidentiel.",
  body,
};
