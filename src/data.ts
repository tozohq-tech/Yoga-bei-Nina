/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Workshop, Qualification } from './types';

export const INSTRUCTOR_BIO = {
  name: 'Nina Rodenjohann', // Elegant name representing the instructor
  title: 'Pädagogin & Yogalehrerin',
  tagline: 'Die Synthese aus pädagogischer Expertise und achtsamer Yogapraxis für mehr Resilienz im Alltag.',
  introduction: 'Mein Verständnis von Yoga geht weit über die Yogamatte hinaus. Yoga ist für mich kein isoliertes Übungssystem und kein leistungsorientiertes Sportprogramm. Vielmehr verstehe ich Yoga als ein alltagstaugliches Gesundheitskonzept, das Menschen dabei unterstützt, bewusster, gesünder, gelassener und verbundener mit sich selbst durch den Alltag zu gehen.',
  philosophieHeadline: 'Gesundheit als Prozess, Achtsamkeit als Anker.',
  philosophieText: 'In meinen Kursen und Workshops stehen daher Achtsamkeit, Selbstwahrnehmung, Salutogenese (die Entstehung von Gesundheit) und die praktische Umsetzung von Yoga im täglichen Leben im Mittelpunkt. Besonders für Menschen in sozialen, pädagogischen oder beratenden Berufen sowie für Eltern ist diese Praxis eine wertvolle Ressource, um die eigene Resilienz zu stärken und dem hohen mentalen Druck im Alltag mit Gelassenheit zu begegnen.',
  antiFitnessDisclaimer: 'Wer ein leistungsorientiertes Training oder ein schnelles Fitnessprogramm sucht, wird bei mir wahrscheinlich nicht den passenden Schwerpunkt finden. Wir trainieren nicht für die perfekte Pose, sondern für ein reguliertes Nervensystem.',
};

export const STORY_TIMELINE = [
  {
    year: '2000 – 2004',
    title: 'Pädagogisches Fundament: Lehramtsstudium',
    description: 'Während meines Studiums hatte ich bei der Beschäftigung mit der indischen Kultur und Geschichte meine erste tiefgreifende Begegnung mit der Yoga-Philosophie. Sie faszinierte mich sofort und legte den theoretischen Grundstein.',
    details: 'Erste eigene Yogastunden ab 2002 vertieften die Leidenschaft auf praktischer Ebene.',
  },
  {
    year: '2004 – 2006',
    title: 'Erzieherausbildung & Praxis',
    description: 'Vertiefung der praktischen Pädagogik. Arbeit in verschiedenen Handlungsfeldern als Erzieherin, Gruppenleitung und später in stellvertretender und leitender Funktion von Kindertageseinrichtungen.',
  },
  {
    year: 'Seit 2007',
    title: 'Pionierarbeit im Kinderyoga',
    description: 'Abschluss meiner ersten Ausbildung zur Kinderyoga-Lehrerin im Jahr 2007. Seitdem kontinuierlicher Unterricht für Kinder in Kitas, Familienzentren und sozialen Projekten.',
    details: 'Fokus auf Inklusion, Diversität und die spielerische Förderung von Kindern mit unterschiedlichsten Entwicklungsbedürfnissen.',
  },
  {
    year: 'Soziales Engagement & Integration',
    title: 'Projekte in benachteiligten Stadtteilen',
    description: 'Leitung von Projekten zur Gesundheitsförderung in sozial benachteiligten Gebieten sowie Yoga-Angebote für Menschen mit besonderen Belastungen und traumatischen Erfahrungen.',
    details: 'Erfahrung im Jugendamt als Fachreferentin mit den Schwerpunkten Inklusion und Bundesteilhabegesetz (BTHG).',
  },
  {
    year: '2018',
    title: 'Iyengar-Yoga-Ausbildung',
    description: 'Ausbildung mit Fokus auf Iyengar-Yoga in Essen. Präzise Ausrichtung (Alignment) und der gezielte Einsatz von Hilfsmitteln ermöglichen jedem Körper – unabhängig von Alter oder Vorkenntnissen – eine heilsame Yogapraxis.',
  },
  {
    year: 'Seit 2022',
    title: 'Vertiefung & Vierjährige Ausbildung',
    description: 'Beginn der umfassenden vierjährigen Yogalehrerausbildung an der renommierten Yoga-Ayurveda-Akademie in Krefeld, um pädagogische Erfahrung und traditionelles ayurvedisches Heilwissen organisch zu verknüpfen.',
  },
];

export const QUALIFICATIONS: Qualification[] = [
  {
    title: 'Lehramtsstudium (Sekundarstufe)',
    period: '2000 – 2004',
    category: 'pedagogy',
    description: 'Wissenschaftliche Auseinandersetzung mit Didaktik, Pädagogik und indischer Kulturgeschichte.',
  },
  {
    title: 'Staatlich anerkannte Erzieherin',
    period: '2004 – 2006',
    category: 'pedagogy',
    description: 'Praxisnahe Ausbildung mit Fokus auf frühkindliche Entwicklung und Beziehungsarbeit.',
  },
  {
    title: 'Fachreferentin für Inklusion & Bundesteilhabegesetz',
    period: 'Laufend',
    category: 'experience',
    description: 'Tätigkeit im Jugendamt zur Förderung von Barrierefreiheit und Teilhabe für Kinder und Jugendliche.',
  },
  {
    title: 'Zertifizierte Kinderyoga-Lehrerin',
    period: '2007',
    category: 'yoga',
    description: 'Ausbildung zur altersgerechten Vermittlung von Achtsamkeit, Bewegung und Entspannung.',
  },
  {
    title: 'Iyengar-Yoga-Zertifizierung',
    period: '2018',
    category: 'yoga',
    description: 'Präzisions- und ausrichtungsorientierte Ausbildung zur anatomisch sicheren Praxisgestaltung.',
  },
  {
    title: 'Fortlaufende 4-jährige Yogalehrer-Ausbildung',
    period: 'Seit 2022',
    category: 'yoga',
    description: 'Tiefgehende Studien an der Yoga-Ayurveda-Akademie Krefeld mit ganzheitlicher Ausrichtung.',
  },
  {
    title: 'Entwicklerin von Fachfortbildungen',
    period: 'Laufend',
    category: 'experience',
    description: 'Konzeption und Durchführung staatlich anerkannter Seminare wie „Yoga als pädagogisches Tool“ und „Yoga für die Sprachentwicklung“.',
  },
];

export const FORTBILDUNGEN = [
  {
    title: 'Yoga als pädagogisches Tool (Modul 1 & 2)',
    target: 'Für pädagogische Fachkräfte in Kita und OGS',
    description: 'Praktische Methoden, um Bewegungs- und Entspannungselemente stressfrei in den pädagogischen Alltag zu integrieren, ohne den Zeitplan zu überlasten.',
  },
  {
    title: 'Yoga für Sprachentwicklung und Sprachförderung',
    target: 'Für Erzieher, Logopäden und Grundschullehrkräfte',
    description: 'Die Synergie aus motorischer Koordination, rhythmischem Atmen und sprachlicher Begleitung. Wie Asanas und Atemspiele die kindliche Sprachentwicklung nachweislich anregen.',
  },
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    day: 'Dienstag',
    name: 'Yoga für Kinder (Kita-Alter)',
    audience: 'Kinder von 4 – 6 Jahren',
    time: '15:30 – 16:15 Uhr',
    status: 'fully_booked',
    location: 'Bewegungsraum, Kita Pusteblume',
  },
  {
    id: 'c2',
    day: 'Dienstag',
    name: 'Yoga im Sportverein',
    audience: 'Erwachsene & Einsteiger',
    time: '18:00 – 19:15 Uhr',
    status: 'fully_booked',
    location: 'Sporthalle, SV Eintracht',
  },
  {
    id: 'c3',
    day: 'Mittwoch',
    name: 'Yoga für Frauen & Mütter',
    audience: 'Für Frauen in Belastungsphasen',
    time: '09:00 – 10:15 Uhr',
    status: 'fully_booked',
    location: 'Achtsamkeitszentrum Süd',
  },
  {
    id: 'c4',
    day: 'Mittwoch',
    name: 'Sanfte Yoga-Praxis & Austausch',
    audience: 'Eltern & pädagogische Fachkräfte',
    time: '19:30 – 20:45 Uhr',
    status: 'fully_booked',
    location: 'Achtsamkeitszentrum Süd',
  },
  {
    id: 'c5',
    day: 'Donnerstag',
    name: 'Yoga für Schulkinder',
    audience: 'Kinder von 6 – 10 Jahren',
    time: '16:00 – 16:45 Uhr',
    status: 'fully_booked',
    location: 'Familienzentrum Mitte',
  },
  {
    id: 'c6',
    day: 'Donnerstag',
    name: 'Yoga für Entspannung & Resilienz',
    audience: 'Pädagoginnen, Lehrkräfte & soziale Berufe',
    time: '18:30 – 20:00 Uhr',
    status: 'fully_booked',
    location: 'Achtsamkeitszentrum Süd',
  },
  {
    id: 'c7',
    day: 'Freitag',
    name: 'Yoga für Kinder (Inklusive Gruppe)',
    audience: 'Kinder mit & ohne besonderen Förderbedarf',
    time: '15:00 – 15:45 Uhr',
    status: 'fully_booked',
    location: 'Integrative Kita Regenbogen',
  },
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'w1',
    title: 'Yoga & Vagusnerv',
    shortDescription: 'Regulierung des Nervensystems bei hoher mentaler Belastung.',
    description: 'Der Vagusnerv ist der Hauptakteur unseres Parasympathikus – dem Nervensystem für Ruhe und Regeneration. In diesem Workshop verknüpfen wir fundiertes neurobiologisches Wissen mit sanften Körper- und Atemübungen des Yoga, um den "Ruhenerv" gezielt anzusteuern und langanhaltenden Stress abzubauen.',
    theme: 'Nervensystem & Stressregulation',
    date: 'Samstag, 12. September 2026',
    time: '10:00 – 14:00 Uhr',
    price: '65 €',
    status: 'available',
    backgroundTheory: 'Der Nervus Vagus wandert vom Hirnstamm bis in den Bauchraum und reguliert Herzfrequenz, Atmung und Verdauung. Unter chronischem Stress verliert er seinen Tonus, was zu Unruhe, Schlafstörungen und emotionaler Erschöpfung führt. Durch gezieltes Dehnen, sanften Druck und bewusste Kehlkopf-Vibrationen (Sprech- und Tönungsübungen im Yoga) lässt sich dieser Tonus nachweislich verbessern.',
    pedagogicalImportance: 'Gerade Fachkräfte in sozialen Berufen und Eltern befinden sich dauerhaft in einem Zustand der "Co-Regulation": Sie müssen die Emotionen anderer regulieren, was das eigene Nervensystem extrem beansprucht. Dieser Workshop vermittelt Ihnen Werkzeuge zur Selbstregulation, um in krisenhaften Alltagssituationen handlungsfähig und gelassen zu bleiben.',
    workshopFlow: [
      'Ankommen & Atem-Check (20 Min)',
      'Theoretische Einführung: Neurobiologie des Stresssystems & Polyvagaltheorie (45 Min)',
      'Sanfte Iyengar-basierte Dehnungssequenz zur Entlastung des Nackens und Brustraums (75 Min)',
      'Teepause & Reflexion in der Kleingruppe (30 Min)',
      'Pranayama (Atemlenkung) & gezielte Aktivierung des Vagusnervs (45 Min)',
      'Tiefenentspannung (Savasana) mit geführter Körperreise (25 Min)',
    ],
  },
  {
    id: 'w2',
    title: 'Yoga & Selbstwirksamkeit',
    shortDescription: 'Die eigene Kraft spüren und den inneren Handlungsspielraum erweitern.',
    description: 'Selbstwirksamkeit bezeichnet den festen Glauben daran, schwierige Situationen aus eigener Kraft erfolgreich bewältigen zu können. Durch präzise, achtsame Körperarbeit im Iyengar-Stil erfahren wir diesen psychologischen Schutzschild direkt auf körperlicher Ebene – wir spüren Standfestigkeit, Aufrichtung und Kraft.',
    theme: 'Ressourcenstärkung & Selbstvertrauen',
    date: 'Sonntag, 25. Oktober 2026',
    time: '11:00 – 15:00 Uhr',
    price: '65 €',
    status: 'available',
    backgroundTheory: 'Das psychologische Konstrukt der Selbstwirksamkeit (nach Albert Bandura) basiert stark auf "Meisterschaftserfahrungen". Im Yoga übersetzen wir dies in physiologische Erfahrungen: Eine fordernde Pose stabil und schmerzfrei zu halten, schafft neue neurologische Bahnen des Erfolgs und der Handlungsfähigkeit.',
    pedagogicalImportance: 'Pädagogische Fachkräfte fühlen sich im Hamsterrad von Systemzwängen und Personalmangel oft ohnmächtig. Das Erleben von physischer und mentaler Selbstwirksamkeit auf der Matte durchbricht das Gefühl der Hilflosigkeit und stärkt das psychologische Immunsystem nachhaltig.',
    workshopFlow: [
      'Meditativer Einstieg: Was bedeutet innere Stärke? (20 Min)',
      'Fachlicher Impuls: Selbstwirksamkeit als Kernfaktor von Resilienz (40 Min)',
      'Kraftvolle Standhaltungen & Erdungssequenz (Iyengar-Fokus) (90 Min)',
      'Erholungspause mit wärmendem Kräutertee (20 Min)',
      'Atemübungen zur Zentrierung und Fokussierung (40 Min)',
      'Integrative Ruhephase & Formulierung persönlicher Anker für den Alltag (30 Min)',
    ],
  },
  {
    id: 'w3',
    title: 'Yoga & Salutogenese',
    shortDescription: 'Was hält mich gesund? Ein präventiver Blick auf Körper und Geist.',
    description: 'Im Gegensatz zur Pathogenese, die nach den Ursachen von Krankheiten sucht, fragt die Salutogenese: Was erhält den Menschen gesund? Wir erforschen die drei Säulen des Kohärenzgefühls – Verstehbarkeit, Handhabbarkeit und Sinnhaftigkeit – und übertragen diese Konzepte direkt in eine nährende Yogapraxis.',
    theme: 'Prävention & Ganzheitliche Gesundheit',
    date: 'Samstag, 14. November 2026',
    time: '10:00 – 14:00 Uhr',
    price: '65 €',
    status: 'few_left',
    backgroundTheory: 'Aaron Antonovsky erforschte, warum manche Menschen trotz schwerster Belastungen gesund bleiben. Die Antwort liegt im Kohärenzgefühl. Im Yoga erfahren wir Verstehbarkeit durch anatomisch präzise Anleitung; Handhabbarkeit durch den Einsatz von Blöcken und Gurten; Sinnhaftigkeit durch die Anbindung an die tiefe Philosophie der Achtsamkeit.',
    pedagogicalImportance: 'Bildungseinrichtungen und Familien brauchen gesunde Vorbilder. Salutogenese im Alltag bedeutet, die eigenen Gesundheitsressourcen proaktiv zu nähren. Dieser Workshop gibt Ihnen eine wissenschaftlich fundierte, alltagstaugliche Anleitung zur präventiven Selbstfürsorge an die Hand.',
    workshopFlow: [
      'Körperwahrnehmung & Einstimmung (15 Min)',
      'Impulsvortrag: Das Salutogenese-Modell & Yoga als Coping-Strategie (45 Min)',
      'Heilsame, regenerative Yogasequenz zur Entlastung der Wirbelsäule (80 Min)',
      'Teepause & Austausch über gesundheitsfördernde Routinen (20 Min)',
      'Pranayama zur Herzratenvariabilitäts-Verbesserung (40 Min)',
      'Geführtes Yoga Nidra (der yogische Schlaf zur Tiefenregeneration) (40 Min)',
    ],
  },
  {
    id: 'w4',
    title: 'Yoga & Resilienz',
    shortDescription: 'Widerstandskraft im sozialen und pädagogischen Alltag stärken.',
    description: 'Resilienz ist die Fähigkeit, Krisen unbeschadet zu überstehen und an ihnen zu wachsen. In diesem Workshop widmen wir uns der physischen und psychischen Elastizität. Durch die bewusste Konfrontation mit sanften Dehnungsreizen und der sofortigen Rückkehr in die Entspannung trainieren wir das "Umschalten" unseres Stresssystems.',
    theme: 'Stressbewältigung & Belastbarkeit',
    date: 'Sonntag, 06. Dezember 2026',
    time: '10:00 – 14:00 Uhr',
    price: '65 €',
    status: 'available',
    backgroundTheory: 'Ein elastischer Muskel regeneriert schneller; ein elastischer Geist fängt Stöße besser ab. Resilienz lässt sich wie ein Muskel trainieren, indem wir im Yoga lernen, in Momenten der Anstrengung ruhig weiterzuatmen. So koppeln wir das Stresssignal im Gehirn von der Angstreaktion ab.',
    pedagogicalImportance: 'Lehrkräfte und Erzieherinnen leiden unter einer extrem hohen Burnout-Quote. Dieser Workshop bietet einen geschützten Raum für Gleichgesinnte, um Erfahrungen auszutauschen, Kraft zu tanken und erprobte Resilienzmechanismen in Form von Mikro-Yoga-Einheiten für den Berufsalltag mitzunehmen.',
    workshopFlow: [
      'Geführtes Centering: Den Alltagsballast ablegen (20 Min)',
      'Kurzvortrag: Die 7 Säulen der Resilienz im Spiegel des Yoga (40 Min)',
      'Mobilisierende und stärkende Asana-Sequenz (Fokus: Core & Rückhalt) (80 Min)',
      'Pause bei ayurvedischen Knabbereien und Tee (25 Min)',
      'Wechselatmung (Nadi Shodhana) zur mentalen Balance (35 Min)',
      'Klangentspannung & geführte Dankbarkeitsmeditation (40 Min)',
    ],
  },
  {
    id: 'w5',
    title: 'Yoga & Atmung (Pranayama)',
    shortDescription: 'Die Brücke zwischen Körper, Geist und unserem vegetativen Nervensystem.',
    description: 'Unsere Atmung ist das einzige Werkzeug unseres autonomen Nervensystems, das wir bewusst steuern können. Wer seine Atmung reguliert, reguliert direkt seine Emotionen und Gedanken. Wir erlernen die traditionellen Atemtechniken (Pranayama) und betrachten ihre physiologischen Effekte aus moderner medizinischer Sicht.',
    theme: 'Atemlenkung & Vitalkraft',
    date: 'Samstag, 16. Januar 2027',
    time: '13:00 – 17:00 Uhr',
    price: '65 €',
    status: 'available',
    backgroundTheory: 'Atemfrequenz und Atemtiefgang modulieren direkt die Amygdala – das Angstzentrum im Gehirn. Durch eine verlangsamte Ausatmung wird der Parasympathikus stimuliert, was die Herztätigkeit beruhigt und den Blutdruck senkt. Atemspiele im Kinderyoga fördern zudem die Sprachwahrnehmung und Lungenkapazität.',
    pedagogicalImportance: 'Atemübungen benötigen weder Zeit noch Hilfsmittel und sind daher das perfekte pädagogische Notfallwerkzeug. Sie können sie unbemerkt mitten in der Klasse, während Elterngesprächen oder in stressigen Übergangsphasen anwenden, um sich sofort zu zentrieren.',
    workshopFlow: [
      'Einführung in die Atemanatomie & Selbstanalyse (30 Min)',
      'Theoretischer Exkurs: Wie Atmung unsere Hirnchemie verändert (40 Min)',
      'Brustkorb-Öffner: Sanfte Asanas zur Schaffung von Atemraum (70 Min)',
      'Frische Luft & Teepause (20 Min)',
      'Stufenweiser Aufbau traditioneller Pranayamas (Ujjayi, Nadi Shodhana, Bhramari) (50 Min)',
      'Stille Atembedachtsamkeit & Ausklang (30 Min)',
    ],
  },
];
