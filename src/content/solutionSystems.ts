/**
 * VALOR, /solutions: the words inside the six system pictures
 * (components/solutions/systems). Each picture shows what that system puts
 * on a person's screen. Everything here is example data and the page says
 * so on every picture: no real company, person or result. The sample lead
 * in the Sales Engine picture comes from content/solutions (sampleLead).
 */

import type { Dict } from "@/i18n";

export type SystemCopy = {
  /** Shown in the corner of every picture. */
  example: string;
  sales: {
    listTitle: string;
    criteria: string[];
    rows: { name: string; meta: string; score: number; pick?: boolean; out?: boolean }[];
    below: string;
    leadTitle: string;
    fit: string;
    signal: string;
    drafted: string;
    approve: string;
  };
  market: {
    radarTitle: string;
    sources: string[];
    blips: [string, string, string];
    briefTitle: string;
    targets: { when: string; signal: string; who: string; chips: [string, string] }[];
    evidence: string;
  };
  brain: {
    libTitle: string;
    docs: { name: string; ver: string; state: string; old?: boolean; pick?: boolean }[];
    chatTitle: string;
    question: string;
    answer: string;
    sourceLabel: string;
    sourceName: string;
    sourceQuote: string;
    verified: string;
  };
  analytics: {
    sourcesTitle: string;
    sources: { name: string; sub: string }[];
    live: string;
    askTitle: string;
    question: string;
    answer: string;
    unit: string;
    bars: { name: string; value: number }[];
    cause: string;
    time: string;
    from: string;
  };
  service: {
    chatTitle: string;
    channels: string[];
    time: string;
    /** who: "c" the customer, "a" the assistant. */
    messages: { who: "c" | "a"; text: string; note?: string }[];
    booked: string;
    teamTitle: string;
    done: { title: string; sub: string };
    escalated: { tag: string; title: string; rows: [string, string][]; draft: string; take: string };
  };
  dealer: {
    hub: string;
    departments: { name: string; score: number; pick?: boolean }[];
    detailTitle: string;
    benchmark: string;
    benchmarkScore: number;
    observations: { text: string; state: string; warn: boolean }[];
    prioritiesLabel: string;
    priorities: string[];
    ready: string;
  };
};

const en: SystemCopy = {
  example: "Example data",
  sales: {
    listTitle: "Companies checked against your criteria",
    criteria: ["Industry", "Size", "Active signal"],
    rows: [
      { name: "Equipment manufacturer", meta: "42 employees", score: 82, pick: true },
      { name: "Packaging supplier", meta: "120 employees", score: 76 },
      { name: "Machinery dealer", meta: "18 employees", score: 71 },
      { name: "Logistics provider", meta: "260 employees", score: 44, out: true },
      { name: "Retail chain", meta: "900 employees", score: 23, out: true },
    ],
    below: "Below your threshold: not contacted",
    leadTitle: "Lead ready for the salesperson",
    fit: "fit score",
    signal: "Published a supplier tender 3 days ago.",
    drafted: "First message drafted",
    approve: "Approve and send",
  },
  market: {
    radarTitle: "Public sources, watched every day",
    sources: ["Tenders", "Company news", "Registers", "Job posts"],
    blips: ["Tender", "Expansion", "New management"],
    briefTitle: "Targets with a reason to call today",
    targets: [
      { when: "3 days ago", signal: "Published a supplier tender", who: "Regional food distributor", chips: ["Strong fit", "Decision maker found"] },
      { when: "This week", signal: "Announced a second warehouse", who: "Building materials wholesaler", chips: ["Strong fit", "2 sources"] },
      { when: "Yesterday", signal: "New head of purchasing", who: "Packaging manufacturer", chips: ["Good fit", "Decision maker found"] },
    ],
    evidence: "Dated evidence attached to each one",
  },
  brain: {
    libTitle: "Approved company knowledge",
    docs: [
      { name: "Approval policy", ver: "v3", state: "Approved", pick: true },
      { name: "Travel rules", ver: "v2", state: "Approved" },
      { name: "Onboarding guide", ver: "v5", state: "Approved" },
      { name: "Approval policy", ver: "v2", state: "Replaced", old: true },
    ],
    chatTitle: "Ask the company",
    question: "Who approves a supplier invoice above €10,000?",
    answer: "The finance director and one managing partner. Below that amount, the head of department is enough.",
    sourceLabel: "Source",
    sourceName: "Approval policy, v3, section 2.1",
    sourceQuote: "Invoices above €10,000 require approval by the finance director and one managing partner.",
    verified: "Current version, verified",
  },
  analytics: {
    sourcesTitle: "Your systems, connected",
    sources: [
      { name: "Finance", sub: "Accounting system" },
      { name: "Operations", sub: "ERP" },
      { name: "Projects", sub: "Spreadsheets" },
    ],
    live: "Live",
    askTitle: "Ask your numbers",
    question: "Which projects are below plan this quarter?",
    answer: "Two of five projects are below plan.",
    unit: "Margin against plan",
    bars: [
      { name: "Project A", value: 6 },
      { name: "Project B", value: 2 },
      { name: "Project C", value: -18 },
      { name: "Project D", value: 9 },
      { name: "Project E", value: -7 },
    ],
    cause: "Main cause: Project C, material costs above budget.",
    time: "Answered in 30 seconds",
    from: "From Finance and Projects",
  },
  service: {
    chatTitle: "Customer chat",
    channels: ["WhatsApp", "Web", "Voice"],
    time: "Saturday, 22:47",
    messages: [
      { who: "c", text: "Hi, is there a free appointment on Monday morning?" },
      { who: "a", text: "Yes. 9:30 or 11:00 are free. Which one suits you?", note: "Answered in 6 seconds" },
      { who: "c", text: "11:00, please." },
      { who: "a", text: "Booked for Monday at 11:00. A confirmation is on its way." },
    ],
    booked: "Booked",
    teamTitle: "Your team's inbox",
    done: { title: "Appointment booked", sub: "Monday 11:00, handled automatically" },
    escalated: {
      tag: "Needs a person",
      title: "Complaint about an invoice",
      rows: [
        ["Urgency", "High"],
        ["Customer", "Existing customer"],
        ["Attached", "Full conversation"],
      ],
      draft: "Reply suggested",
      take: "Take over",
    },
  },
  dealer: {
    hub: "six departments",
    departments: [
      { name: "Sales", score: 78 },
      { name: "Service", score: 71 },
      { name: "Inventory", score: 46, pick: true },
      { name: "F&I", score: 52 },
      { name: "Marketing", score: 68 },
      { name: "Retention", score: 63 },
    ],
    detailTitle: "Inventory",
    benchmark: "Peer benchmark",
    benchmarkScore: 61,
    observations: [
      { text: "Stock older than 90 days", state: "Above peers", warn: true },
      { text: "Stock turn", state: "Below peers", warn: true },
      { text: "Pricing against the market", state: "In line", warn: false },
    ],
    prioritiesLabel: "Priorities for the next 90 days",
    priorities: ["Clear aged stock", "Raise F&I attachment", "Invite service customers to buy"],
    ready: "Analysis ready in under a minute",
  },
};

const sl: SystemCopy = {
  example: "Primer podatkov",
  sales: {
    listTitle: "Podjetja, preverjena po vaših kriterijih",
    criteria: ["Panoga", "Velikost", "Aktiven signal"],
    rows: [
      { name: "Proizvajalec opreme", meta: "42 zaposlenih", score: 82, pick: true },
      { name: "Dobavitelj embalaže", meta: "120 zaposlenih", score: 76 },
      { name: "Trgovec s stroji", meta: "18 zaposlenih", score: 71 },
      { name: "Logistično podjetje", meta: "260 zaposlenih", score: 44, out: true },
      { name: "Trgovska veriga", meta: "900 zaposlenih", score: 23, out: true },
    ],
    below: "Pod vašim pragom: brez stika",
    leadTitle: "Lead, pripravljen za prodajalca",
    fit: "ujemanje",
    signal: "Pred 3 dnevi je objavilo razpis za dobavitelje.",
    drafted: "Prvo sporočilo pripravljeno",
    approve: "Odobri in pošlji",
  },
  market: {
    radarTitle: "Javni viri, spremljani vsak dan",
    sources: ["Razpisi", "Novice podjetij", "Registri", "Zaposlitveni oglasi"],
    blips: ["Razpis", "Širitev", "Novo vodstvo"],
    briefTitle: "Cilji z razlogom za klic danes",
    targets: [
      { when: "Pred 3 dnevi", signal: "Objavilo razpis za dobavitelje", who: "Regionalni distributer hrane", chips: ["Močno ujemanje", "Odločevalec najden"] },
      { when: "Ta teden", signal: "Napovedalo drugo skladišče", who: "Veletrgovec z gradbenim materialom", chips: ["Močno ujemanje", "2 vira"] },
      { when: "Včeraj", signal: "Nov vodja nabave", who: "Proizvajalec embalaže", chips: ["Dobro ujemanje", "Odločevalec najden"] },
    ],
    evidence: "Vsakemu so priloženi datirani dokazi",
  },
  brain: {
    libTitle: "Odobreno znanje podjetja",
    docs: [
      { name: "Pravilnik o odobritvah", ver: "v3", state: "Odobreno", pick: true },
      { name: "Pravila za službene poti", ver: "v2", state: "Odobreno" },
      { name: "Priročnik za uvajanje", ver: "v5", state: "Odobreno" },
      { name: "Pravilnik o odobritvah", ver: "v2", state: "Zamenjano", old: true },
    ],
    chatTitle: "Vprašajte podjetje",
    question: "Kdo odobri račun dobavitelja nad 10.000 €?",
    answer: "Finančni direktor in en poslovodni partner. Pod tem zneskom zadostuje vodja oddelka.",
    sourceLabel: "Vir",
    sourceName: "Pravilnik o odobritvah, v3, točka 2.1",
    sourceQuote: "Račune nad 10.000 € odobrita finančni direktor in en poslovodni partner.",
    verified: "Aktualna različica, preverjeno",
  },
  analytics: {
    sourcesTitle: "Vaši sistemi, povezani",
    sources: [
      { name: "Finance", sub: "Računovodski sistem" },
      { name: "Operativa", sub: "ERP" },
      { name: "Projekti", sub: "Preglednice" },
    ],
    live: "V živo",
    askTitle: "Vprašajte svoje številke",
    question: "Kateri projekti so to četrtletje pod planom?",
    answer: "Dva od petih projektov sta pod planom.",
    unit: "Marža glede na plan",
    bars: [
      { name: "Projekt A", value: 6 },
      { name: "Projekt B", value: 2 },
      { name: "Projekt C", value: -18 },
      { name: "Projekt D", value: 9 },
      { name: "Projekt E", value: -7 },
    ],
    cause: "Glavni vzrok: projekt C, stroški materiala nad proračunom.",
    time: "Odgovor v 30 sekundah",
    from: "Iz financ in projektov",
  },
  service: {
    chatTitle: "Klepet s stranko",
    channels: ["WhatsApp", "Splet", "Glas"],
    time: "Sobota, 22.47",
    messages: [
      { who: "c", text: "Pozdravljeni, imate v ponedeljek dopoldne prost termin?" },
      { who: "a", text: "Da. Prosta sta 9.30 in 11.00. Kateri vam ustreza?", note: "Odgovor v 6 sekundah" },
      { who: "c", text: "Ob 11.00, prosim." },
      { who: "a", text: "Rezervirano za ponedeljek ob 11.00. Potrditev je na poti." },
    ],
    booked: "Rezervirano",
    teamTitle: "Predal vaše ekipe",
    done: { title: "Termin rezerviran", sub: "Ponedeljek ob 11.00, urejeno samodejno" },
    escalated: {
      tag: "Potrebuje človeka",
      title: "Pritožba glede računa",
      rows: [
        ["Nujnost", "Visoka"],
        ["Stranka", "Obstoječa stranka"],
        ["Priloženo", "Celoten pogovor"],
      ],
      draft: "Predlog odgovora pripravljen",
      take: "Prevzemi",
    },
  },
  dealer: {
    hub: "šest oddelkov",
    departments: [
      { name: "Prodaja", score: 78 },
      { name: "Servis", score: 71 },
      { name: "Zaloga", score: 46, pick: true },
      { name: "Financiranje", score: 52 },
      { name: "Marketing", score: 68 },
      { name: "Zvestoba", score: 63 },
    ],
    detailTitle: "Zaloga",
    benchmark: "Primerljive avtohiše",
    benchmarkScore: 61,
    observations: [
      { text: "Zaloga, starejša od 90 dni", state: "Nad primerljivimi", warn: true },
      { text: "Obrat zaloge", state: "Pod primerljivimi", warn: true },
      { text: "Cene glede na trg", state: "V skladu", warn: false },
    ],
    prioritiesLabel: "Prioritete za naslednjih 90 dni",
    priorities: ["Razprodati staro zalogo", "Povečati delež financiranja", "Servisne stranke povabiti k nakupu"],
    ready: "Analiza pripravljena v manj kot minuti",
  },
};

export const systemCopy: Dict<SystemCopy> = { en, sl };
