/**
 * Case study reali. Solo fatti verificabili: niente metriche non misurate.
 * Lingue: it / en. Il diagramma "flow" è l'unico elemento visivo.
 */

export type Locale = 'it' | 'en';

export interface CaseStudyContent {
  title: string;
  label: string;
  summary: string;
  role: string;
  status: string;
  challenge: string;
  solution: string;
  flow: string[];
  outcome: string[];
}

export interface CaseStudy {
  slug: string;
  stack: string[];
  content: Record<Locale, CaseStudyContent>;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'hostid-web',
    stack: ['Gemini API', 'XML', 'Alloggiati Web', 'Ross 1000'],
    content: {
      it: {
        title: 'Hostid Web',
        label: 'Prodotto · Hospitality',
        summary:
          'Pre-check-in online per strutture ricettive, con invio automatico dei dati ad Alloggiati Web e Ross 1000.',
        role: 'Prodotto, design e sviluppo',
        status: 'In uso stagionale in due strutture di famiglia',
        challenge:
          'Registrare gli ospiti e comunicare le presenze è un adempimento obbligatorio e ripetitivo: raccolta dei documenti, trascrizione dei dati, invio ai portali. Per una piccola struttura è tempo sottratto all’accoglienza e una fonte di errori.',
        solution:
          'L’host crea un soggiorno e invia un link di pre-check-in. L’ospite carica i documenti, letti automaticamente con l’API Gemini. I dati verificati vengono inviati ad Alloggiati Web e a Ross 1000. Per la Regione Marche il tracciato XML è stato implementato a partire dalle specifiche ufficiali ottenute dall’ente regionale.',
        flow: [
          'Link di pre-check-in',
          'Caricamento documenti',
          'Lettura con AI',
          'Verifica dei dati',
          'Invio ad Alloggiati Web e Ross 1000',
        ],
        outcome: [
          'Usato in condizioni reali in due strutture ricettive; al momento in pausa.',
          'Dati inviati ai portali senza trascrizione manuale.',
          'Tracciato regionale implementato dalle specifiche ufficiali dell’ente.',
        ],
      },
      en: {
        title: 'Hostid Web',
        label: 'Product · Hospitality',
        summary:
          'Online pre-check-in for accommodation providers, with automatic submission of guest data to Alloggiati Web and Ross 1000.',
        role: 'Product, design and development',
        status: 'In seasonal use at two family-run properties',
        challenge:
          'Registering guests and reporting arrivals is a mandatory, repetitive task: collecting documents, retyping data, submitting to the portals. For a small property it takes time away from hosting and introduces errors.',
        solution:
          'The host creates a stay and sends a pre-check-in link. The guest uploads their documents, which are read automatically with the Gemini API. Verified data is submitted to Alloggiati Web and Ross 1000. For the Marche region, the XML format was implemented from the official specifications obtained from the regional body.',
        flow: [
          'Pre-check-in link',
          'Document upload',
          'AI reading',
          'Data verification',
          'Submission to Alloggiati Web and Ross 1000',
        ],
        outcome: [
          'Used in real conditions at two accommodation properties; currently paused.',
          'Data submitted to the portals without manual retyping.',
          'Regional format implemented from the body’s official specifications.',
        ],
      },
    },
  },
  {
    slug: 'nilm-domotica',
    stack: ['NILM', 'IoT', 'Domotica'],
    content: {
      it: {
        title: 'NILM per la domotica',
        label: 'Progetto · IoT ed energia',
        summary:
          'Software con integrazione NILM (Non-Intrusive Load Monitoring) su un parco installato di impianti domotici residenziali.',
        role: 'Sviluppo software',
        status: 'Progetto concluso',
        challenge:
          'Portare il monitoraggio non intrusivo dei carichi su impianti domotici reali, già installati presso utenze residenziali.',
        solution:
          'Sviluppo del software di integrazione NILM all’interno della piattaforma di un’azienda di domotica.',
        flow: [
          'Consumo aggregato',
          'Algoritmo NILM',
          'Integrazione nel software',
          'Impianti residenziali',
        ],
        outcome: [
          'Software di integrazione NILM in produzione su un parco installato di impianti residenziali.',
        ],
      },
      en: {
        title: 'NILM for home automation',
        label: 'Project · IoT and energy',
        summary:
          'Software integrating NILM (Non-Intrusive Load Monitoring) across an installed base of residential home-automation systems.',
        role: 'Software development',
        status: 'Project completed',
        challenge:
          'Bringing non-intrusive load monitoring to real home-automation systems already installed in residential homes.',
        solution:
          'Developed the NILM integration software within a home-automation company’s platform.',
        flow: [
          'Aggregate consumption',
          'NILM algorithm',
          'Software integration',
          'Residential systems',
        ],
        outcome: [
          'NILM integration software in production across an installed base of residential systems.',
        ],
      },
    },
  },
  {
    slug: 'hubwater',
    stack: ['Laravel 11', 'Filament', 'MariaDB', 'MongoDB', 'Redis', 'AWS'],
    content: {
      it: {
        title: 'Hubwater — Analisi del backoffice e dei report',
        label: 'Analisi · Backoffice e IoT',
        summary:
          'Analisi del backoffice per erogatori d’acqua IoT e della generazione dei report di sostenibilità, con demo e proposta tecnica.',
        role: 'Analisi dei sistemi e proposta tecnica',
        status: 'Analisi e demo presentate, proposta in valutazione',
        challenge:
          'Il sistema di generazione dei report, ereditato da un team precedente, era fermo da mesi: dati a zero, code di lavoro instabili e nessun ambiente di staging per testare le correzioni.',
        solution:
          'Analisi del codice e dell’infrastruttura per individuare le cause del blocco, con una demo della generazione dei report e una proposta di intervento: template PDF con selezione libera del periodo, correzione di query e code, ambiente di staging.',
        flow: [
          'Dati degli erogatori',
          'Aggregazione per periodo',
          'Template PDF',
          'Invio automatico al cliente',
        ],
        outcome: [
          'Cause del blocco dei report individuate.',
          'Demo presentata al cliente.',
          'Proposta tecnica in valutazione.',
        ],
      },
      en: {
        title: 'Hubwater — Backoffice and reporting analysis',
        label: 'Analysis · Backoffice and IoT',
        summary:
          'Analysis of a backoffice for IoT water dispensers and of its sustainability report generation, with a demo and a technical proposal.',
        role: 'Systems analysis and technical proposal',
        status: 'Analysis and demo presented, proposal under review',
        challenge:
          'The report generation system, inherited from a previous team, had been down for months: zero-value data, unstable job queues and no staging environment to test fixes.',
        solution:
          'Code and infrastructure analysis to find the causes of the outage, with a demo of report generation and a proposed plan: PDF templates with free period selection, query and queue fixes, a staging environment.',
        flow: [
          'Dispenser data',
          'Aggregation by period',
          'PDF template',
          'Automatic delivery to the client',
        ],
        outcome: [
          'Causes of the report outage identified.',
          'Demo presented to the client.',
          'Technical proposal under review.',
        ],
      },
    },
  },
];

export const CASE_STUDY_SLUGS = CASE_STUDIES.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
