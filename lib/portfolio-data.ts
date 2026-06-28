export const profile = {
  name: "Finaritra Andriambololona",
  role: "Développeur & Économiste Quantitatif",
  tagline:
    "Je conçois des solutions data et IA qui transforment des problèmes complexes en leviers de croissance concrets — de la modélisation financière au déploiement d'applications intelligentes.",
  location: "Antananarivo, Madagascar",
  email: "andriambololonafinaritra5@gmail.com",
  phone: "+261 38 93 191 72",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  kaggle: "https://kaggle.com",
}

export const about = [
  "Développeur et économiste quantitatif, je vis à l'intersection de l'informatique et de l'économie quantitative. Ma plus grande obsession : identifier les problèmes majeurs de la société et combiner ces deux mondes pour les résoudre, avec une attention particulière au développement des pays en Pays En voie Développement.",
  "Polyvalent et orienté résultats, je maîtrise aussi bien la conception d'applications full-stack que la modélisation financière, le machine learning et l'intelligence artificielle générative. Je ne me contente pas de livrer du code : je conçois des produits qui créent de la valeur mesurable.",
  "Curieux, rigoureux et passionné par l'innovation, je transforme une idée en prototype fonctionnel rapidement, puis en solution robuste prête pour la production. Si vous cherchez un partenaire capable de comprendre votre métier autant que votre technologie, parlons-en.",
]

export const spokenLanguages = [
  { name: "Malagasy", level: "Langue maternelle" },
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Intermédiaire" },
]

export type Education = {
  period: string
  degree: string
  school: string
  description: string
  topics: string[]
}

export const education: Education[] = [
  {
    period: "2025",
    degree: "Master en Macro-Finance & Modélisation",
    school: "Université d'Antananarivo — Faculté EGS",
    description:
      "Spécialisation en modélisation économique et financière, analyse macroéconomique et méthodes quantitatives appliquées à la finance.",
    topics: ["Macro-finance", "Modélisation", "Économétrie", "Prévision"],
  },
  {
    period: "En cours",
    degree:
      "Licence 3 en Informatique Statistique Appliquée & Intelligence Artificielle",
    school: "Institut Supérieur Polytechnique de Madagascar",
    description:
      "Formation à l'intersection de la statistique, du développement logiciel et de l'intelligence artificielle, orientée vers la résolution de problèmes concrets.",
    topics: ["Statistique", "Intelligence artificielle", "Développement", "Data"],
  },
  {
    period: "Diplômé",
    degree: "Licence en Économie Mathématique",
    school: "Université d'Antananarivo — Faculté EGS",
    description:
      "Fondamentaux solides en économie quantitative, mathématiques appliquées et analyse des données économiques.",
    topics: ["Économie quantitative", "Mathématiques", "Analyse", "Statistique"],
  },
]

export type Certification = {
  issuer: string
  title: string
  details: string[]
}

export const certifications: Certification[] = [
  {
    issuer: "Hedera Group",
    title: "Développeur certifié Hedera",
    details: ["Développement sur la technologie d'Hedera"],
  },
  {
    issuer: "Orange Digital Center",
    title: "Automatisation & Business Intelligence",
    details: [
      "Automatisation des tâches en JavaScript",
      "Power BI",
      "Automatisation par IA (en cours)",
    ],
  },
]

export type SkillGroup = {
  category: string
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Langages & Frameworks",
    skills: [
      { name: "JavaScript (React, Node, Express)", level: 70 },
      { name: "Python (Django, FastAPI)", level: 80 },
      { name: "Java", level: 60 },
      { name: "C# / PHP", level: 72 },
    ],
  },
  {
    category: "Data Science & IA",
    skills: [
      { name: "TensorFlow", level: 60 },
      { name: "LangChain & RAG", level: 70 },
      { name: "Embeddings & recherche vectorielle", level: 79 },
      { name: "Prompting sur API IA", level: 90 },
    ],
  },
  {
    category: "Quant & Business Intelligence",
    skills: [
      { name: "SQL", level: 80 },
      { name: "Power BI / DAX", level: 90 },
      { name: "Modélisation financière", level: 85 },
      { name: "Puppeteer / Automatisation", level: 84 },
    ],
  },
]

export type Project = {
  title: string
  period: string
  description: string
  tags: string[]
  metric: string
  link: string
}

export const projects: Project[] = [
  {
    title: "RAG sur modèles IA locaux",
    period: "2024",
    description:
      "Système de Retrieval-Augmented Generation exécuté sur des modèles d'IA locaux : préparation des données, intégration de frameworks (LangChain), embeddings et recherche vectorielle pour des réponses contextualisées.",
    tags: ["LangChain", "RAG", "Embeddings", "Recherche vectorielle"],
    metric: "100% local",
    link: "#",
  },
  {
    title: "API de prédiction sur le marché EUR/USD",
    period: "2024",
    description:
      "API de prédiction des rendements sur la paire EUR/USD : collecte de données via Yfinance, préparation des features (rendements, momentum, fusion avec d'autres paires) et modélisation prédictive.",
    tags: ["Python", "FastAPI", "Yfinance", "Finance quantitative"],
    metric: "Données temps réel",
    link: "#",
  },
  {
    title: "Application de gestion de ferme avec IA",
    period: "2023",
    description:
      "Application web full-stack JavaScript pour la gestion d'exploitations agricoles, avec un assistant IA intégré : conception MVC (modèles, vues, contrôleurs) et prompting sur l'API Mistral.",
    tags: ["Full-stack JS", "Node.js", "MVC", "API Mistral"],
    metric: "Assistant IA intégré",
    link: "#",
  },
  {
    title: "Plateforme de recherche d'emploi",
    period: "2023",
    description:
      "Application web facilitant la mise en relation entre candidats et offres d'emploi, avec une expérience utilisateur fluide et une architecture évolutive.",
    tags: ["React", "Node.js", "Express", "SQL"],
    metric: "Web app complète",
    link: "#",
  },
]

export const navItems = [
  { id: "apropos", label: "À propos" },
  { id: "formation", label: "Formation" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Réalisations" },
  { id: "contact", label: "Contact" },
]
