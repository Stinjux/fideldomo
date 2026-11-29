import { icon, pageHero, breadcrumbLd, SITE, telHref } from "../../lib.mjs";

const lang = "en";
const path = "/en/quote/";
const crumbs = [{ name: "Home", href: "/en/" }, { name: "Online quote", href: path }];

// [clé, valeur transmise (français), libellé affiché, sous-titre, icône]
// Les valeurs restent en français pour que toutes les demandes arrivent au même format.
const sectors = [
  ["industriel", "Industriel", "Industrial", "Plant, shop, processes", "factory"],
  ["alimentaire", "Industries alimentaires", "Food industry", "Production, processing", "silo"],
  ["agricole", "Agricole", "Agricultural", "Farm, greenhouse, building", "leaf"],
  ["residentiel", "Résidentiel", "Residential", "Smart home", "home"],
  ["ccm", "C.C.M. / alertes SMS", "C.C.M. / SMS alerts", "Communication, control", "sms"],
  ["autre", "Autre projet", "Other project", "Tell us about it", "pencil"],
];

// [valeur transmise (français), libellé affiché, secteurs]
const services = [
  ["Conception de système automatisé sur mesure", "Custom automated system design", "industriel alimentaire agricole ccm autre"],
  ["Panneau de contrôle (fabrication ou modernisation)", "Control panel (new build or upgrade)", "industriel alimentaire agricole ccm autre"],
  ["Alertes et rapports SMS", "SMS alerts and reports", "industriel alimentaire agricole ccm residentiel autre"],
  ["Contrôle à distance", "Remote control", "industriel alimentaire agricole ccm residentiel autre"],
  ["Acquisition de données / rapports de production", "Data acquisition / production reports", "industriel alimentaire agricole ccm"],
  ["Électromécanique de bâtiment", "Building electromechanics", "industriel alimentaire agricole autre"],
  ["Ligne de production / convoyeurs", "Production line / conveyors", "industriel alimentaire"],
  ["Silos, vrilles et acheminement d’ingrédients", "Silos, augers and ingredient conveying", "alimentaire agricole industriel"],
  ["Dosage / balance", "Dosing / scales", "alimentaire industriel"],
  ["Chambre froide / porte de congélateur", "Cold room / freezer door", "alimentaire industriel agricole"],
  ["Salle blanche", "Clean room", "alimentaire industriel"],
  ["Fours industriels", "Industrial ovens", "alimentaire industriel"],
  ["Ventilation / CVC", "Ventilation / HVAC", "industriel alimentaire agricole residentiel autre"],
  ["Air comprimé / pneumatique", "Compressed air / pneumatics", "industriel alimentaire agricole"],
  ["Plomberie / plans d’eau", "Plumbing / wash stations", "alimentaire industriel agricole"],
  ["Structures sur mesure (racking, mezzanine, plateformes)", "Custom structures (racking, mezzanine, platforms)", "industriel alimentaire agricole"],
  ["Sécurité des procédés (gardes, capteurs, rideaux optiques)", "Process safety (guards, sensors, light curtains)", "industriel alimentaire"],
  ["Dépannage / réparation d’équipement", "Equipment troubleshooting / repair", "industriel alimentaire agricole autre"],
  ["Plan de maintenance préventive", "Preventive maintenance plan", "industriel alimentaire agricole ccm"],
  ["Instrumentation biotechnologique", "Biotechnology instrumentation", "agricole industriel"],
  ["Serrures et éclairage intelligents", "Smart locks and lighting", "residentiel"],
  ["Caméras et système d’alarme", "Cameras and alarm system", "residentiel"],
  ["Contrôle parental", "Parental controls", "residentiel"],
  ["Échangeur d’air intelligent", "Smart air exchanger", "residentiel"],
];

const opt = (value, label) => `<option value="${value}">${label}</option>`;

const body = `
${pageHero({
  lang,
  eyebrow: "Free, no-obligation quote",
  title: "Request your quote online",
  lead: "Describe your project in 3 quick steps. Our team will review your request and get back to you as soon as possible.",
  image: "panneau-controle-automate-interface-operateur",
  imageAlt: "Control panel with programmable controller and operator interface",
  crumbs,
  ctas: false,
})}

<section class="section">
  <div class="container contact-grid contact-grid--quote">
    <div class="form-card" data-reveal="up">
      <ol class="steps-bar" aria-hidden="true">
        <li class="is-current">1. Your project</li>
        <li>2. Details</li>
        <li>3. Contact info</li>
      </ol>
      <form id="form-soumission" data-endpoint="${SITE.formEndpoint}" data-mailto="${SITE.email}" method="post" action="${SITE.formEndpoint.replace("/ajax", "")}">
        <input type="hidden" name="_subject" value="Nouvelle demande de soumission — site Web (anglais)">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_captcha" value="false">
        <input type="hidden" name="Langue" value="Anglais">
        <div class="hp" aria-hidden="true"><label>Do not fill <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>

        <fieldset class="step is-current">
          <legend class="sr-only">Step 1: your project</legend>
          <h2>What is your project?</h2>
          <p>Choose the sector that best matches your needs.</p>
          <div class="field" data-required-group role="radiogroup" aria-labelledby="lbl-secteur" aria-required="true">
            <p id="lbl-secteur" class="sr-only">Sector (required)</p>
            <div class="choice-grid">
              ${sectors.map(([k, v, l, s, ic]) => `<label class="choice"><input type="radio" name="Secteur" value="${v}" data-key="${k}" required><span>${icon(ic)}${l}<small>${s}</small></span></label>`).join("\n              ")}
            </div>
            <p class="error">Please choose a sector.</p>
          </div>
          <div class="field" style="margin-top:26px" role="group" aria-labelledby="lbl-services">
            <p id="lbl-services" class="label">Services needed <span class="hint" style="display:inline">(optional, multiple choices allowed)</span></p>
            <div class="chips">
              ${services.map(([v, l, f]) => `<label class="chip" data-for="${f}"><input type="checkbox" name="Services" value="${v}"><span>${l}</span></label>`).join("\n              ")}
            </div>
          </div>
          <div class="step-actions"><button class="btn btn--blue" type="button" data-next>Continue ${icon("arrow")}</button></div>
        </fieldset>

        <fieldset class="step">
          <legend class="sr-only">Step 2: details</legend>
          <h2>Tell us about your project</h2>
          <p>The more details you give us, the more accurate our quote will be.</p>
          <div class="form-grid">
            <div class="field full">
              <label for="q-desc">Project description <span class="req">*</span></label>
              <textarea id="q-desc" name="Description" required minlength="15" placeholder="E.g. We want to automate sugar conveying between our silo and the production room, with dosing and daily reports…"></textarea>
              <p class="error">Please describe your project in a few sentences (15 characters minimum).</p>
            </div>
            <div class="field">
              <label for="q-ville">Project city <span class="req">*</span></label>
              <input id="q-ville" name="Ville du projet" type="text" required autocomplete="address-level2" placeholder="E.g. Granby">
              <p class="error">Please enter the project city.</p>
            </div>
            <div class="field">
              <label for="q-delai">Desired timeline</label>
              <select id="q-delai" name="Échéancier">
                <option value="">Choose…</option>
                ${opt("Urgent (bris ou dépannage)", "Urgent (breakdown or repair)")}
                ${opt("Dans le prochain mois", "Within the next month")}
                ${opt("D’ici 1 à 3 mois", "In 1 to 3 months")}
                ${opt("Dans plus de 3 mois", "In more than 3 months")}
                ${opt("À déterminer", "To be determined")}
              </select>
            </div>
            <div class="field">
              <label for="q-budget">Approximate budget</label>
              <select id="q-budget" name="Budget">
                <option value="">I don’t know yet</option>
                ${opt("Moins de 5 000 $", "Under $5,000")}
                ${opt("5 000 $ à 25 000 $", "$5,000 to $25,000")}
                ${opt("25 000 $ à 100 000 $", "$25,000 to $100,000")}
                ${opt("Plus de 100 000 $", "Over $100,000")}
              </select>
            </div>
            <div class="field">
              <label for="q-type">Type of request</label>
              <select id="q-type" name="Type de demande">
                ${opt("Nouveau projet", "New project")}
                ${opt("Modernisation d’un équipement existant", "Upgrade of existing equipment")}
                ${opt("Réparation ou dépannage", "Repair or troubleshooting")}
                ${opt("Entretien / maintenance préventive", "Maintenance / preventive maintenance")}
              </select>
            </div>
          </div>
          <div class="step-actions">
            <button class="btn btn--outline" type="button" data-prev>${icon("arrowLeft")} Back</button>
            <button class="btn btn--blue" type="button" data-next>Continue ${icon("arrow")}</button>
          </div>
        </fieldset>

        <fieldset class="step">
          <legend class="sr-only">Step 3: contact information</legend>
          <h2>Your contact information</h2>
          <p>We only use it to respond to you about your project.</p>
          <div class="form-grid">
            <div class="field">
              <label for="q-nom">Full name <span class="req">*</span></label>
              <input id="q-nom" name="Nom" type="text" required autocomplete="name">
              <p class="error">Please enter your name.</p>
            </div>
            <div class="field">
              <label for="q-ent">Company</label>
              <input id="q-ent" name="Entreprise" type="text" autocomplete="organization">
            </div>
            <div class="field">
              <label for="q-mail">Email <span class="req">*</span></label>
              <input id="q-mail" name="email" type="email" required autocomplete="email">
              <p class="error">Please enter a valid email address.</p>
            </div>
            <div class="field">
              <label for="q-tel">Phone <span class="req">*</span></label>
              <input id="q-tel" name="Téléphone" type="tel" required autocomplete="tel" minlength="10" placeholder="450 555-1234">
              <p class="error">Please enter a valid phone number.</p>
            </div>
            <div class="field full" role="radiogroup" aria-labelledby="lbl-pref">
              <p id="lbl-pref" class="label">Preferred contact method</p>
              <div class="chips">
                <label class="chip"><input type="radio" name="Préférence de contact" value="Téléphone" checked><span>Phone</span></label>
                <label class="chip"><input type="radio" name="Préférence de contact" value="Courriel"><span>Email</span></label>
                <label class="chip"><input type="radio" name="Préférence de contact" value="Texto"><span>Text message</span></label>
              </div>
            </div>
            <div class="field full">
              <label class="consent"><input type="checkbox" name="Consentement" required> <span>I agree that Fidel Domotique may use this information to contact me about my request, in accordance with the <a href="/en/privacy-policy/" target="_blank">privacy policy</a>. <span class="req">*</span></span></label>
              <p class="error">Your consent is required to process the request.</p>
            </div>
          </div>
          <div class="step-actions">
            <button class="btn btn--outline" type="button" data-prev>${icon("arrowLeft")} Back</button>
            <button class="btn" type="submit">Send my request ${icon("arrow")}</button>
          </div>
          <div class="form-alert" role="alert"></div>
        </fieldset>
      </form>
      <div class="form-status" role="status">
        ${icon("check")}
        <h2>Thank you, your request has been sent!</h2>
        <p class="lead">A member of our team will contact you as soon as possible, ${SITE.hours.daysEn.toLowerCase()}, ${SITE.hours.labelEn}.</p>
        <a class="btn btn--outline" href="/en/projects/">See our projects in the meantime ${icon("arrow")}</a>
      </div>
    </div>

    <aside class="aside-card" data-reveal="right" aria-label="Why choose Fidel Domotique">
      <p class="eyebrow">Why choose us</p>
      <h2 style="font-size:1.5rem">One subcontractor, from A to Z</h2>
      <ul class="checklist" style="margin:22px 0 28px">
        <li>Qualified team: industrial mechanics, electromechanics, technicians and an engineer</li>
        <li>Design, fabrication, installation and commissioning</li>
        <li>Schneider Electric controller integration</li>
        <li>Remote monitoring and preventive maintenance</li>
        <li>In business since ${SITE.founded}</li>
      </ul>
      <p style="margin-bottom:6px;color:#fff;font-weight:600">Prefer to email us?</p>
      <p style="margin:0"><a href="mailto:${SITE.email}" style="color:#9fbcf0">${SITE.email}</a>${SITE.phone ? `<br><a href="${telHref()}" style="color:#9fbcf0">${SITE.phone}</a>` : ""}<br>${SITE.hours.daysEn}, ${SITE.hours.labelEn}</p>
    </aside>
  </div>
</section>
`;

export default {
  path,
  out: "en/quote/index.html",
  title: "Free Online Quote | Fidel Domotique",
  description:
    "Request a free quote: automation, control panels, electromechanics, ventilation or home automation. Fast response from our team in Quebec.",
  body,
  ld: [breadcrumbLd(crumbs)],
};
