/*
  Bouton « Nouvel étudiant » de la borne HoloPro (équipe FA52, GNG1503).
  Catalogue de conseils pour la première semaine, tirés des fiches vérifiées
  (base_connaissances.json) et des pages officielles de uottawa.ca.
  Chaque conseil a :
    - pour : à qui il s'adresse (tous, ou un critère du profil) ;
    - p    : sa priorité (plus petit = plus important) ;
    - fr / en : le texte affiché (court : il est aussi mis dans le code QR) ;
    - src  : la page officielle.
  La borne choisit les 10 conseils les plus importants pour le profil donné.
*/
const PROFIL_QUESTIONS = [
  { id: "niveau", fr: "Vous êtes…", en: "You are…", choix: [
    { v: "bac", fr: "En 1re année (baccalauréat)", en: "In 1st year (bachelor's)" },
    { v: "transfert", fr: "Transféré(e) d'un autre établissement", en: "Transferring from another school" },
    { v: "superieur", fr: "Aux études supérieures", en: "In graduate studies" },
  ]},
  { id: "canada", fr: "Vous venez d'arriver au Canada ?", en: "Did you just arrive in Canada?", choix: [
    { v: "oui", fr: "Oui", en: "Yes" },
    { v: "non", fr: "Non", en: "No" },
  ]},
  { id: "faculte", fr: "Votre faculté", en: "Your faculty", choix: [
    { v: "genie", fr: "Génie", en: "Engineering" },
    { v: "sciences", fr: "Sciences", en: "Science" },
    { v: "sante", fr: "Sciences de la santé / Médecine", en: "Health Sciences / Medicine" },
    { v: "sociales", fr: "Sciences sociales", en: "Social Sciences" },
    { v: "arts", fr: "Arts / Éducation", en: "Arts / Education" },
    { v: "telfer", fr: "Gestion (Telfer)", en: "Management (Telfer)" },
    { v: "droit", fr: "Droit", en: "Law" },
  ]},
  { id: "logement", fr: "Vous habitez…", en: "You live…", choix: [
    { v: "residence", fr: "En résidence", en: "In residence" },
    { v: "horscampus", fr: "Hors campus", en: "Off campus" },
  ]},
];

const CONSEILS = [
  { pour: {}, p: 1, src: "https://www.uottawa.ca/en/contact",
    fr: "Connectez-vous à uoZone : votre dossier étudiant, votre horaire et votre horaire d'examens s'y trouvent.",
    en: "Log in to uoZone: your student record, class schedule and exam schedule are all there." },
  { pour: {}, p: 2, src: "https://www.uottawa.ca/campus-life/student-card/get-student-card",
    fr: "Récupérez votre carte uOttawa au 90, privé Université, pièce 145 : pièce d'identité, U-Pass et accès au gym et à la bibliothèque.",
    en: "Pick up your uOttawa card at 90 University Private, room 145: it is your ID, your U-Pass and your gym and library access." },
  { pour: { canada: "oui" }, p: 2.5, src: "https://www.uottawa.ca/study/international-students/university-health-insurance-plan-uhip",
    fr: "Votre assurance maladie RAMU (UHIP) est obligatoire : elle s'active une fois inscrit à un cours. Apprenez à l'utiliser avant d'en avoir besoin.",
    en: "Your UHIP health insurance is mandatory and starts once you enrol in a course. Learn how to use it before you need it." },
  { pour: { canada: "oui" }, p: 3, src: "https://www.uottawa.ca/current-students/uoglobal",
    fr: "Passez au Bureau international (pavillon Tabaret, pièce M386) : accueil, intégration et programme uOGlobal.",
    en: "Visit the International Office (Tabaret Hall, room M386) for welcome, integration and the uOGlobal program." },
  { pour: {}, p: 4, src: "https://www.uottawa.ca/campus-life/upass",
    fr: "Votre U-Pass est sur votre carte : autobus et O-Train d'OC Transpo et de la STO à volonté. La station uOttawa est sur le campus.",
    en: "Your U-Pass is on your card: unlimited OC Transpo and STO buses and O-Train. uOttawa station is right on campus." },
  { pour: {}, p: 5, src: "https://www.uottawa.ca/about-us/news-all/new-space-better-experience-it-service-desk-moves",
    fr: "Activez votre courriel Microsoft 365 et ouvrez Brightspace (vos cours en ligne). Un souci de mot de passe ? Centre de services TI, Morisset, pièce 06.",
    en: "Set up your Microsoft 365 email and open Brightspace (your online courses). Password trouble? IT Service Centre, Morisset, room 06." },
  { pour: { faculte: "genie" }, p: 5.5, src: "https://www.uottawa.ca/faculty-engineering/student-hub/mentoring",
    fr: "Centre de mentorat de génie (SITE 1030) : sans rendez-vous, du lundi au vendredi de 9 h à 16 h, pour vos cours et vos méthodes d'étude.",
    en: "Engineering Mentoring Centre (SITE 1030): drop in Monday to Friday, 9 a.m. to 4 p.m., for course help and study strategies." },
  { pour: {}, p: 6, src: "https://www.uottawa.ca/study/academic-support-mentoring/faculty-mentoring-centres",
    fr: "Repérez le centre de mentorat de votre faculté : des étudiants plus avancés, qui ont suivi vos cours, vous conseillent.",
    en: "Find your faculty's mentoring centre: senior students who took your courses share tips and study strategies.", sauf: { faculte: "genie" } },
  { pour: {}, p: 6.5, src: "https://www.uottawa.ca/campus-life/are-you-ready/report-emergencies",
    fr: "Enregistrez le Service de la protection : 613-562-5411 (24 h/24), et installez l'application SecurUO pour les alertes.",
    en: "Save Protection Services: 613-562-5411 (24/7), and install the SecurUO app for emergency alerts." },
  { pour: { logement: "residence" }, p: 7, src: "https://www.uottawa.ca/campus-life/eat-campus/meal-plans",
    fr: "En résidence, votre plan de repas est sur votre carte. La salle à manger du Centre universitaire est ouverte de 6 h à 23 h.",
    en: "In residence, your meal plan is on your card. The dining hall in the University Centre is open from 6 a.m. to 11 p.m." },
  { pour: { faculte: "genie" }, p: 7, src: "https://www.uottawa.ca/faculty-engineering/student-hub/academic-office",
    fr: "Une question sur votre programme ou vos cours ? Bureau académique de génie, pavillon SITE, STE 1020.",
    en: "Questions about your program or courses? Engineering Academic Office, SITE building, STE 1020." },
  { pour: { faculte: "droit" }, p: 7, src: "https://www.uottawa.ca/about-us/administration-services/facilities/campus-maps/building/fauteux-hall",
    fr: "Bureaux de premier cycle : droit civil en FTX 201, common law en FTX 237. La bibliothèque Brian-Dickson est aux 4e et 5e étages de Fauteux.",
    en: "Undergraduate offices: civil law in FTX 201, common law in FTX 237. The Brian-Dickson Law Library is on floors 4 and 5 of Fauteux Hall." },
  { pour: { faculte: ["arts", "sociales", "telfer", "droit"] }, p: 7.5, src: "https://www.uottawa.ca/study/academic-support-mentoring/academic-writing-help",
    fr: "Premier travail écrit ? Le Centre d'aide à la rédaction (110, privé Université) offre des rendez-vous de 30 minutes.",
    en: "First written assignment? The Academic Writing Help Centre (110 University Private) offers 30-minute appointments." },
  { pour: {}, p: 8, src: "https://www.uottawa.ca/campus-life/health-wellness/student-health-wellness-centre",
    fr: "Le Centre de santé et de mieux-être étudiant (Complexe Minto, N203) offre médecins et soutien en santé mentale aux étudiants.",
    en: "The Student Health and Wellness Centre (Minto Complex, N203) offers doctors and mental health support for students." },
  { pour: {}, p: 8.5, src: "https://www.uottawa.ca/library/learning-crossroads/study-spaces-crx",
    fr: "Trouvez votre coin d'étude : bibliothèque Morisset ou 2e et 5e étages du CRX. Les salles de groupe se réservent en ligne.",
    en: "Find your study spot: Morisset Library or floors 2 and 5 of CRX. Group study rooms can be booked online." },
  { pour: { faculte: "genie" }, p: 9, src: "https://www.uottawa.ca/faculty-engineering/centre-entrepreneurship-engineering-design/facilities",
    fr: "Découvrez le CEED au 1er étage du Complexe STEM : imprimantes 3D, découpe laser et ateliers pour vos projets de conception.",
    en: "Discover CEED on the 1st floor of the STEM Complex: 3D printers, laser cutters and workshops for your design projects." },
  { pour: { logement: "horscampus" }, p: 9, src: "https://www.uottawa.ca/en/contact",
    fr: "Vous cherchez un logement ? Le Service du logement (90, privé Université, pièce 145) informe aussi sur le logement hors campus.",
    en: "Looking for housing? Housing Services (90 University Private, room 145) also helps with off-campus housing." },
  { pour: {}, p: 9.5, src: "https://www.seuo-uosu.com/services/cas",
    fr: "Joignez un club : environ 300 clubs reconnus. Le bureau des clubs est au Centre universitaire, 2e étage.",
    en: "Join a club: about 300 recognized clubs. The clubs office is on the 2nd floor of the University Centre." },
  { pour: { faculte: ["genie", "sciences", "telfer", "sociales", "arts"] }, p: 10, src: "https://www.uottawa.ca/faculty-engineering/undergraduate-studies/programs",
    fr: "Pensez au programme COOP : des stages rémunérés de 4 mois pendant vos études. Bureau COOP : pavillon Desmarais, DMS 3101.",
    en: "Consider Co-op: paid 4-month work terms during your studies. Co-op Office: Desmarais Hall, DMS 3101.", sauf: { niveau: "superieur" } },
  { pour: {}, p: 10.5, src: "https://www.uottawa.ca/campus-life/recreation/hours-operation",
    fr: "Bougez ! Gym et piscine au pavillon Montpetit : la plupart des étudiants sont déjà membres de Gee-Gees Rec.",
    en: "Get moving! Gym and pool at Montpetit Hall: most students are already Gee-Gees Rec members." },
  { pour: {}, p: 11, src: "https://www.uottawa.ca/study/important-academic-dates-deadlines",
    fr: "Notez les dates clés de la session : semaine de lecture, fin des cours et examens finaux.",
    en: "Note the key dates of the term: reading week, last day of classes and final exams." },
  { pour: { canada: "oui" }, p: 11.5, src: "https://www.uottawa.ca/study/career-experiential-learning/career-development",
    fr: "Besoin d'un emploi sur le campus ? Le Carrefour carrière (UCU, pièce 216) aide aussi avec le CV à la canadienne.",
    en: "Need an on-campus job? The Career Corner (UCU, room 216) also helps with a Canadian-style résumé." },
  { pour: {}, p: 12, src: "https://www.uottawa.ca/study/fees-financial-support",
    fr: "Bourses et aide financière : Service de l'aide financière, pavillon Desmarais, pièce 3156.",
    en: "Scholarships and financial aid: Financial Aid and Awards Service, Desmarais Hall, room 3156." },
  { pour: {}, p: 13, src: "https://www.uottawa.ca/study/academic-support-mentoring/accommodation-services-available",
    fr: "Un handicap ou un problème de santé ? Le Service des accommodements scolaires peut adapter vos cours et vos examens.",
    en: "A disability or health condition? Academic Accommodations can adapt your classes and exams." },
];

function correspond(critere, profil) {
  return Object.entries(critere || {}).every(([cle, val]) =>
    Array.isArray(val) ? val.includes(profil[cle]) : profil[cle] === val);
}

/* Renvoie les 10 conseils les plus importants pour ce profil. */
function conseilsPour(profil) {
  return CONSEILS
    .filter((c) => correspond(c.pour, profil) && !(c.sauf && correspond(c.sauf, profil)))
    .sort((a, b) => a.p - b.p)
    .slice(0, 10);
}
