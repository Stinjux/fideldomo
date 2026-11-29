import { img, icon, pageHero, featureList, ctaBand, breadcrumbLd, serviceLd } from "../../lib.mjs";

const lang = "en";
const path = "/en/residential/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Residential", href: path }];

const items = [
  ["lock", "Keyless smart locks"],
  ["camera", "Surveillance camera system with night vision, motion and sound detection"],
  ["bell", "Notifications on your mobile phone when something is wrong at home"],
  ["bulb", "Lighting controlled from your mobile device"],
  ["utensils", "Smart kitchen"],
  ["tv", "Smart TV"],
  ["sofa", "Smart furniture"],
  ["wind", "Smart air exchanger (HVAC)"],
  ["door", "Airlock-type decontamination system at your home’s entrances"],
  ["box", "Smart parcel box"],
];

const rows = [
  {
    icon: "shield",
    title: "Make your home safer",
    text: "Our home automation systems include a security component that acts as an alarm system. Surveillance cameras, motion detectors and door and window sensors keep a constant eye on your home. Receive personalized notifications alerting you in real time when something unusual happens.",
  },
  {
    icon: "lock",
    title: "Set up parental controls on all your smart devices",
    text: "Have children and don’t want them browsing just any website or accessing unwanted content? Parental controls help prevent this kind of situation. They can be applied to mobile phones, tablets, smartwatches and more.",
  },
  {
    icon: "mobile",
    title: "Control your home remotely from your mobile device",
    text: "Do you often forget to turn off the lights, or wonder whether you locked the door after leaving home? That will no longer be a problem: with home automation, you can turn your home’s devices on or off from your mobile phone. The same goes for adjusting the temperature and locking the doors.",
  },
];

const body = `
${pageHero({
  lang,
  eyebrow: "Make your home smart",
  title: "Get the most out of every feature of your home",
  lead: "By integrating home automation devices, you will make your home smart and more responsive to your preferences. Thanks to industrial-grade components, your home automation system will be highly reliable over time.",
  image: "maison-intelligente-cuisine-moderne",
  imageAlt: "Smart home controlled from a mobile phone",
  crumbs,
  ctas: "residentiel",
})}

<section class="section" aria-labelledby="materiel-title">
  <div class="container">
    <div class="split" style="margin-bottom:56px">
      <div>
        <h2 id="materiel-title" class="split-words">Home automation equipment</h2>
        <p class="lead" data-reveal="up">Here are some examples of home automation equipment that can be installed in your home and controlled remotely.</p>
      </div>
      <figure class="media-frame media-frame--wide" data-reveal="zoom" style="margin:0">
        ${img("tablette-controle-domotique-maison", "Home automation control tablet in a smart home", { sizes: "(max-width: 900px) 100vw, 50vw" })}
      </figure>
    </div>
    ${featureList(items)}
  </div>
</section>

<section class="section section--soft" aria-label="Benefits of home automation">
  <div class="container">
    <div class="cols3" data-stagger="0.12">
      ${rows.map((r) => `<div class="col-item" data-reveal="up"><span class="feature-icon">${icon(r.icon)}</span><h3>${r.title}</h3><p>${r.text}</p></div>`).join("\n      ")}
    </div>
  </div>
</section>

${ctaBand({
  lang,
  title: "Let’s create something great together.",
  lead: "Request your quote now: we will assess your needs and propose a custom home automation solution.",
  image: "maison-intelligente-cuisine-moderne",
  href: "/en/quote/?secteur=residentiel",
})}
`;

export default {
  path,
  out: "en/residential/index.html",
  title: "Home Automation and Smart Homes | Fidel Domotique",
  description:
    "Keyless locks, cameras, lighting, HVAC and alerts on your phone: make your home smart with industrial-grade components. Online quote available.",
  body,
  ld: [breadcrumbLd(crumbs), serviceLd("Residential home automation", "Installation of home automation and security systems for smart homes.", path)],
};
