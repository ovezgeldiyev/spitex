import services1 from "@/assets/images/services/1.svg";
import services2 from "@/assets/images/services/2.svg";
import services3 from "@/assets/images/services/3.svg";
import services4 from "@/assets/images/services/4.svg";
import services5 from "@/assets/images/services/5.svg";
import services6 from "@/assets/images/services/6.svg";
import news1 from "@/assets/images/news/1.webp";
import news2 from "@/assets/images/news/2.webp";
import news3 from "@/assets/images/news/3.webp";
import news4 from "@/assets/images/news/4.webp";
import team1 from "@/assets/images/team/1.webp";

import {
  applyIcon1,
  applyIcon2,
  applyIcon3,
  clockIcon,
  emailIcon,
  locationIcon,
  phoneIcon,
} from "./SVG";

// landing page start
export const servicesList = [
  {
    id: "1",
    icon: services1,
    title: "Abklärung, Beratung und Koordination:",
    text: "Zu Beginn unserer Tätigkeit steht ein persönliches Gespräch mit Ihnen, um Ihren persönlichen Pflegebedarf zu ermitteln. Gerne tauschen wir uns auch mit Ihren Angehörigen aus. Zusätzlich kommunizieren wir mit ihren Ärzt*innen und Therapeut*innen um die geeigneten Pflegeziele festzulegen und den Pflegeprozess dahingehend zu strukturieren. Wir halten uns dabei an die 12 Aktivitäten des Lebens nach Liliane Juchli.",
  },
  {
    id: "2",
    icon: services2,
    title: "Grundpflege",
    text: "Die Grundpflege beinhaltet Unterstützung in den Aktivitäten des täglichen Lebens, mit individuellen Ergänzungen. Hierzu gehören beispielsweise:",
    splitIndex: 4,
    list: [
      {
        id: "1",
        text: "Körperpflege",
      },
      {
        id: "2",
        text: "Kleiden",
      },
      {
        id: "3",
        text: "Ernährung",
      },
      {
        id: "4",
        text: "Ausscheidung",
      },
      {
        id: "5",
        text: "Verschiedene Prophylaxen",
      },
      {
        id: "6",
        text: "Bewegungsübungen",
      },
      {
        id: "7",
        text: "Mobilisation",
      },
      {
        id: "8",
        text: "Spezielle Lagerungen",
      },
    ],
  },
  {
    id: "3",
    icon: services3,
    title: "Behandlungspflege",
    text: "Im Rahmen der Behandlungspflege führen wir medizinischen Massnahmen aus, die durch Ärzt*innen angeordnet wurden. Hierzu gehören unter anderem folgende Leistungen:",
    splitIndex: 4,
    list: [
      {
        id: "1",
        text: "Vitalzeichenkontrolle (Puls, Blutdruck, Sauerstoffsättigung)",
      },
      {
        id: "2",
        text: "Atemtherapien",
      },
      {
        id: "3",
        text: "Venöse und kapillare Blutentnahmen inklusive Blutzuckerbestimmung",
      },
      {
        id: "4",
        text: "Vorbereiten und Verabreichen von Medikamenten",
      },
      {
        id: "5",
        text: "Injektionen und Infusionen",
      },
      {
        id: "6",
        text: "Sonden- und Infusionstherapien",
      },
      {
        id: "7",
        text: "Katheteranlage und Versorgung",
      },
      {
        id: "8",
        text: "Versorgung von Stoma, Port-a-Cath und PICC-Line",
      },
      {
        id: "9",
        text: "Wundversorgung",
      },
    ],
  },
  {
    id: "4",
    icon: services4,
    title: "Spezielle Pflege",
    text: "Unsere spezialisierten Pflegefachkräfte bieten Ihnen auch in komplexen Situationen mit ihrer Erfahrung eine hochwertige Pflege an. Zu unseren Schwerpunkten zählen unter anderem:",
    splitIndex: 3,
    list: [
      {
        id: "1",
        text: "Palliative Care",
      },
      {
        id: "2",
        text: "Schmerz- und Symptommanagement",
      },
      {
        id: "3",
        text: "Pflege bei Demenz",
      },
      {
        id: "4",
        text: "Verschiedenste neurologische Erkrankungen und Folgeerkrankungen, wie Tetra- und Paraplegien, Multiple Sklerose oder Morbus Parkinson",
      },
      {
        id: "5",
        text: "Wundmanagement",
      },
    ],
  },
  {
    id: "5",
    icon: services5,
    title: "Nachtpflege",
    text: "Sollten Sie vorübergehend den Bedarf an einer 24h Betreuung haben, besprechen wir gerne mit Ihnen die Möglichkeiten und finden mit Ihnen gemeinsam eine für Sie passende Lösung.",
  },
  {
    id: "6",
    icon: services6,
    title: "Physiotherapie",
    text: "Wir arbeiten eng mit Physiotherapeut*innen mit verschiedenen Schwerpunkten zusammen und können Sie in der Auswahl für die geeigneten Therapeut*innen unterstützen.",
  },
];
export const newsList = [
  {
    id: "1",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "2",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "3",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "4",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
];
export const contactInfoList = [
  {
    id: "1",
    icon: locationIcon,
    title: "Adresse",
    text: (
      <>
        Spitex Cura Mobile <br /> Heerenwiesen 1 <br /> 8050 Zurich
      </>
    ),
  },
  {
    id: "2",
    icon: phoneIcon,
    title: "Telefon",
    text: "+41 79 433 20 57",
  },
  {
    id: "3",
    icon: emailIcon,
    title: "E-Mail",
    text: "hallo@cura-mobile.ch",
  },
  {
    id: "4",
    icon: clockIcon,
    title: "Öffnungszeiten",
    text: "Montag bis Freitag, 7:00 – 16:00",
  },
];
export const specialList = [
  {
    id: "1",
    title: "Individuelle Betreuung",
    text: "Kontinuität der Pflege bedeutet, dass Sie immer bekannte Gesichter sehen – und die Sie kennen.",
  },
  {
    id: "2",
    title: "Ganzheitliche Unterstützung",
    text: "Wir kümmern uns um körperliches, emotionales und soziales Wohlbefinden, nicht nur um medizinische Aufgaben.",
  },
  {
    id: "3",
    title: "Einbeziehung der Familie",
    text: "Wir beziehen Angehörige in jede Entscheidung ein, schulen sie und halten sie informiert.",
  },
  {
    id: "4",
    title: "Schweizer Qualitätsstandards",
    text: "Wir sind Mitglied der Association Spitex privée Suisse und von allen Krankenkassen anerkannt.",
  },
];
export const teamList = [
  {
    id: "1",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "2",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "3",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "4",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
];
export const expertsList = [
  {
    id: "1",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "2",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "3",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "4",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
];
export const nursesList = [
  {
    id: "1",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "2",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "3",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "4",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "5",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "6",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "7",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
  {
    id: "8",
    avatar: team1,
    name: "Anna Müller",
    job: "Clinical Supervisor",
    linkedin: "#",
    twitter: "#",
    globe: "#",
  },
];
export const topicList = [
  {
    id: "1",
    value: "Lorem Ipsum1",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const blogList = [
  {
    id: "1",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "2",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "3",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "4",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
  {
    id: "5",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "6",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "7",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "8",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
  {
    id: "9",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "10",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "11",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "12",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
  {
    id: "13",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "14",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "15",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "16",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
  {
    id: "17",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "18",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "19",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "20",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
  {
    id: "21",
    image: news1,
    link: "/blog-post",
    title: "5 Wege, um den Schlaf von Senioren zu verbessern",
  },
  {
    id: "22",
    image: news2,
    link: "/blog-post",
    title: "5 einfache Übungen zur Verbesserung der Beweglichkeit",
  },
  {
    id: "23",
    image: news3,
    link: "/blog-post",
    title: "Neuer Workshop zur Demenzpflege gestartet",
  },
  {
    id: "24",
    image: news4,
    link: "/blog-post",
    title: "Lernen Sie unseren Betreuer des Monats kennen: Lukas",
  },
];
export const applyList = [
  {
    id: "1",
    icon: applyIcon1,
    title: "Angehende Fachkräfte",
    text: "Bauen Sie eine erfüllende Karriere als zertifizierte*r Pflegehelfer*in auf. Keine Vorkenntnisse erforderlich.",
  },
  {
    id: "2",
    icon: applyIcon2,
    title: "Erfahrene Pflegekräfte",
    text: "Verbessern Sie Ihre Fähigkeiten mit speziellen Weiterbildungen, Kompetenz- und Praxistagen.",
  },
  {
    id: "3",
    icon: applyIcon3,
    title: "Familie & Freunde",
    text: "Erhalten Sie praktische Tipps und das Vertrauen, um geliebte Menschen sicher zu Hause zu betreuen.",
  },
];
export const eventList = [
  {
    id: "1",
    day: 18,
    month: "September",
    year: 2025,
    title: "Kolibri Care Academy Informationsveranstaltung",
    location:
      "Spitex Cura Mobiles Ausbildungszentrum. Musterstrasse 10, 8050 Zürich",
    startTime: "18:00",
    endTime: "19:30",
    link: "/sub/event-form",
  },
];
export const offersList = [
  {
    id: "1",
    title: "Lehrgang Pflegehilfe",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "2",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "3",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "4",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "5",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "6",
    title: "Lehrgang Pflegehilfe",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "7",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "8",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "9",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
  {
    id: "10",
    title: "Zertifizierter Pflegeassistenten-Programm",
    text: "Ein 12-wöchiger, hausinterner und klassenbasierter Kurs, der persönliche Pflege, Mobilitätshilfe und grundlegende medizinische Verfahren abdeckt. Verhältnis von Hauptinstruktor zu Schülern 1:8, praktische Übungen mit echten Klienten.",
    type: "Hybrid",
    price: "€2,300",
    link: "/sub/course-detail",
  },
];
export const sourceList = [
  {
    id: "1",
    value: "Lorem Ipsum1",
  },
  {
    id: "2",
    value: "Lorem Ipsum2",
  },
  {
    id: "3",
    value: "Lorem Ipsum3",
  },
  {
    id: "4",
    value: "Lorem Ipsum4",
  },
];
export const countryList = [
  {
    id: "1",
    value: "Lorem1",
  },
  {
    id: "2",
    value: "Lorem2",
  },
  {
    id: "3",
    value: "Lorem3",
  },
  {
    id: "4",
    value: "Lorem4",
  },
];
export const cityList = [
  {
    id: "1",
    value: "Lorem1",
  },
  {
    id: "2",
    value: "Lorem2",
  },
  {
    id: "3",
    value: "Lorem3",
  },
  {
    id: "4",
    value: "Lorem4",
  },
];
export const postCodeList = [
  {
    id: "1",
    value: "Lorem1",
  },
  {
    id: "2",
    value: "Lorem2",
  },
  {
    id: "3",
    value: "Lorem3",
  },
  {
    id: "4",
    value: "Lorem4",
  },
];

// landing end
