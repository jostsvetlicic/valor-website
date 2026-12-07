import StoryFrame, { type StoryCopy } from "@/components/story/StoryFrame";
import { at, Bar, DecisionCard, MailWindow, OutCard, ReplyCard, Status, Swap, Tick } from "@/components/story/parts";
import type { Dict, Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";

/**
 * The example shipment, the same one as the "Shipment documents" sample in
 * the interactive demo (content/demo.ts): a commercial invoice and a packing
 * list whose gross weights differ by 180 kg. Example data, shown as such on
 * the page.
 */

/** Index of the customs field the two papers disagree on (gross weight). */
const FLAG = 5;

type Copy = StoryCopy & {
  // The email.
  mail: string;
  sender: string;
  subject: string;
  from: string;
  mailText: string;
  files: [string, string][];
  inbox: [string, string, string][];
  // The invoice.
  inv: string;
  invNo: string;
  shipperK: string;
  shipper: string;
  consigneeK: string;
  consignee: string;
  termsK: string;
  terms: string;
  codeK: string;
  desc: string;
  qty: string;
  value: string;
  /** Invoice lines: description, quantity, value. */
  lines: [string, string, string][];
  invValueK: string;
  invValue: string;
  grossK: string;
  grossInv: string;
  // The packing list.
  pl: string;
  plNo: string;
  pallets: string;
  contents: string;
  grossKg: string;
  /** Packing list lines: pallet numbers, contents, gross weight. */
  packs: [string, string, string][];
  packages: string;
  grossPl: string;
  // The prepared customs data.
  sys: string;
  sysDoc: string;
  draft: string;
  approved: string;
  incotermK: string;
  packagesK: string;
  plShort: string;
  fieldCount: string;
  fromDocs: string;
  // The decision.
  needs: string;
  shipment: string;
  cardOk: string;
  cardOpen: [string, string];
  cardSettled: [string, string];
  keep: string;
  use: string;
  approve: string;
  // What is prepared.
  customsK: string;
  customsSub: string;
  ready: string;
  logK: string;
  logHead: string;
  logSub: string;
  saved: string;
  replyTo: string;
  drafted: string;
  replyBody: string;
  send: string;
};

const copy: Dict<Copy> = {
  en: {
    title: "Follow one shipment.",
    intro: "Today your declarant reads both papers and types the data in by hand. This is the same shipment with VALOR.",
    steps: [
      "Tuesday, 07:41. Shipment papers arrive by email.",
      "VALOR reads the invoice and the packing list.",
      "It prepares the customs data.",
      "It checks one paper against the other. One weight differs.",
      "Your declarant decides and approves.",
      "The customs data and the note to the shipper are prepared.",
    ],
    approveLine: "Your declarant approves everything. Nothing is submitted without them.",
    mail: "Mail",
    sender: "Supplier B",
    subject: "Shipment 7781",
    from: "Export, Supplier B",
    mailText: "Dear team, attached are the commercial invoice and the packing list for shipment 7781. Pickup Thursday.",
    files: [
      ["Invoice_7781.pdf", "112 KB"],
      ["Packing_list_7781.pdf", "64 KB"],
    ],
    inbox: [
      ["Carrier G", "Invoice for transport 7702", "07:12"],
      ["Customer C", "Where is shipment 7764?", "Mon"],
      ["Customer H", "Transport order: 4 pallets to Koper", "Mon"],
    ],
    inv: "COMMERCIAL INVOICE",
    invNo: "No. 7781",
    shipperK: "Shipper",
    shipper: "Supplier B, Graz",
    consigneeK: "Consignee",
    consignee: "Customer C, Celje",
    termsK: "Terms:",
    terms: "FCA Graz",
    codeK: "Commodity code:",
    desc: "Description",
    qty: "Qty",
    value: "Value",
    lines: [
      ["Bolts M10 × 60", "100,000", "27,000.00"],
      ["Bolts M12 × 80", "30,000", "15,600.00"],
      ["Bolts M8 × 40", "40,000", "3,780.00"],
    ],
    invValueK: "Invoice value",
    invValue: "46,380.00 EUR",
    grossK: "Gross weight",
    grossInv: "8,420 kg",
    pl: "PACKING LIST",
    plNo: "Shipment 7781",
    pallets: "Pallets",
    contents: "Contents",
    grossKg: "Gross kg",
    packs: [
      ["1-7", "Bolts M10 × 60", "4,880"],
      ["8-10", "Bolts M12 × 80", "2,490"],
      ["11-12", "Bolts M8 × 40", "870"],
    ],
    packages: "12 pallets",
    grossPl: "8,240 kg",
    sys: "Customs",
    sysDoc: "Declaration data",
    draft: "Draft · prepared by VALOR",
    approved: "Approved",
    incotermK: "Incoterm",
    packagesK: "Packages",
    plShort: "packing list",
    fieldCount: "7 fields",
    fromDocs: "From 2 documents",
    needs: "Needs a person",
    shipment: "Shipment 7781",
    cardOk: "6 of 7 fields are ready",
    cardOpen: ["Gross weight", "The invoice says 8,420 kg. The packing list says 8,240 kg."],
    cardSettled: ["Gross weight from the packing list", "8,240 kg"],
    keep: "Use 8,420",
    use: "Use 8,240",
    approve: "Approve data",
    customsK: "Customs · Declaration data",
    customsSub: "12 pallets · 8,240 kg · FCA Graz",
    ready: "Ready to declare",
    logK: "Log",
    logHead: "1 correction recorded",
    logSub: "What was read, what changed, who approved",
    saved: "Saved",
    replyTo: "Reply to Supplier B",
    drafted: "Drafted by VALOR",
    replyBody:
      "Thank you for the documents for shipment 7781. The invoice says 8,420 kg and the packing list 8,240 kg. We used the packing list. Please confirm.",
    send: "Approve and send",
  },
  sl: {
    title: "Spremljajte eno pošiljko.",
    intro: "Danes vaš deklarant prebere oba dokumenta in podatke vnese ročno. To je ista pošiljka z VALOR.",
    steps: [
      "Torek, 07:41. Dokumenti pošiljke prispejo po e-pošti.",
      "VALOR prebere račun in pakirni list.",
      "Pripravi carinske podatke.",
      "Dokumenta primerja med seboj. Ena teža odstopa.",
      "Odloči in potrdi vaš deklarant.",
      "Carinski podatki in sporočilo pošiljatelju so pripravljeni.",
    ],
    approveLine: "Vse potrdi vaš deklarant. Brez njega se nič ne odda.",
    mail: "Pošta",
    sender: "Dobavitelj B",
    subject: "Pošiljka 7781",
    from: "Izvoz, Dobavitelj B",
    mailText: "Pozdravljeni, v prilogi sta trgovski račun in pakirni list za pošiljko 7781. Prevzem v četrtek.",
    files: [
      ["Racun_7781.pdf", "112 KB"],
      ["Pakirni_list_7781.pdf", "64 KB"],
    ],
    inbox: [
      ["Prevoznik G", "Račun za prevoz 7702", "07:12"],
      ["Kupec C", "Kje je pošiljka 7764?", "pon"],
      ["Kupec H", "Transportni nalog: 4 palete v Koper", "pon"],
    ],
    inv: "TRGOVSKI RAČUN",
    invNo: "Št. 7781",
    shipperK: "Pošiljatelj",
    shipper: "Dobavitelj B, Gradec",
    consigneeK: "Prejemnik",
    consignee: "Kupec C, Celje",
    termsK: "Pariteta:",
    terms: "FCA Gradec",
    codeK: "Tarifna oznaka:",
    desc: "Opis",
    qty: "Kol.",
    value: "Vrednost",
    lines: [
      ["Vijaki M10 × 60", "100.000", "27.000,00"],
      ["Vijaki M12 × 80", "30.000", "15.600,00"],
      ["Vijaki M8 × 40", "40.000", "3.780,00"],
    ],
    invValueK: "Vrednost računa",
    invValue: "46.380,00 EUR",
    grossK: "Bruto teža",
    grossInv: "8.420 kg",
    pl: "PAKIRNI LIST",
    plNo: "Pošiljka 7781",
    pallets: "Palete",
    contents: "Vsebina",
    grossKg: "Bruto kg",
    packs: [
      ["1-7", "Vijaki M10 × 60", "4.880"],
      ["8-10", "Vijaki M12 × 80", "2.490"],
      ["11-12", "Vijaki M8 × 40", "870"],
    ],
    packages: "12 palet",
    grossPl: "8.240 kg",
    sys: "Carina",
    sysDoc: "Podatki za deklaracijo",
    draft: "Osnutek · pripravil VALOR",
    approved: "Potrjeno",
    incotermK: "Pariteta",
    packagesK: "Tovorki",
    plShort: "pakirni list",
    fieldCount: "7 polj",
    fromDocs: "Iz 2 dokumentov",
    needs: "Potrebuje človeka",
    shipment: "Pošiljka 7781",
    cardOk: "6 od 7 polj je pripravljenih",
    cardOpen: ["Bruto teža", "Na računu je 8.420 kg. Na pakirnem listu je 8.240 kg."],
    cardSettled: ["Bruto teža s pakirnega lista", "8.240 kg"],
    keep: "Uporabi 8.420",
    use: "Uporabi 8.240",
    approve: "Potrdi podatke",
    customsK: "Carina · Podatki za deklaracijo",
    customsSub: "12 palet · 8.240 kg · FCA Gradec",
    ready: "Pripravljeno",
    logK: "Dnevnik",
    logHead: "1 popravek zabeležen",
    logSub: "Kaj je bilo prebrano, kaj spremenjeno, kdo je potrdil",
    saved: "Shranjeno",
    replyTo: "Odgovor dobavitelju B",
    drafted: "Pripravil VALOR",
    replyBody:
      "Hvala za dokumente za pošiljko 7781. Na računu je 8.420 kg, na pakirnem listu 8.240 kg. Uporabili smo pakirni list. Prosimo, potrdite.",
    send: "Potrdi in pošlji",
  },
};

/**
 * Freight forwarding and customs, shown on one shipment: the invoice and the
 * packing list arrive by email, VALOR reads both and prepares the customs
 * data, finds the one weight the two papers disagree on, the declarant
 * decides, and the data and a note to the shipper are ready. Same board,
 * frame and scroll driver as the order story on the homepage.
 */
export default function OneShipment({ locale = "en", id = "story" }: { locale?: Locale; id?: string }) {
  const t = copy[locale];
  /** The prepared customs data: label, value. */
  const fields: [string, string][] = [
    [t.shipperK, t.shipper],
    [t.consigneeK, t.consignee],
    [t.incotermK, t.terms],
    [t.codeK.replace(":", ""), "7318 15"],
    [t.packagesK, t.packages],
    [t.grossK, t.grossInv],
    [t.invValueK, t.invValue],
  ];

  return (
    <StoryFrame id={id} locale={locale} copy={t} className="oo-ship">
      {/* 1. The email. */}
      <div className="oo-obj" data-oo="mail">
        <MailWindow
          app={t.mail}
          sender={t.sender}
          time="07:41"
          subject={t.subject}
          from={t.from}
          text={t.mailText}
          files={t.files}
          inbox={t.inbox}
        />
      </div>

      {/* 2. The two attached papers: the invoice, and the packing list under it. */}
      <div className="oo-obj" data-oo="paper">
        <div className="oo-stack">
          <i className="oo-scan" />
          <div className="oo-sheet">
            <div className="oo-paper-top">
              <i className="oo-logo" />
              <p>
                <b>{t.inv}</b>
                {t.invNo}
              </p>
            </div>
            <div className="oo-parties">
              <p>
                <span className="oo-lbl">{t.shipperK}</span>
                <b>
                  <span className="oo-hl" style={at(-4)}>
                    {t.shipper}
                  </span>
                </b>
              </p>
              <p>
                <span className="oo-lbl">{t.consigneeK}</span>
                <b>
                  <span className="oo-hl" style={at(-4)}>
                    {t.consignee}
                  </span>
                </b>
              </p>
            </div>
            <p className="oo-terms">
              <span>
                {t.termsK}{" "}
                <b className="oo-hl" style={at(-2)}>
                  {t.terms}
                </b>
              </span>
              <span>
                {t.codeK}{" "}
                <b className="oo-hl" style={at(-2)}>
                  7318 15
                </b>
              </span>
            </p>
            <div className="oo-prow oo-prow-3 oo-phead">
              <span>{t.desc}</span>
              <span>{t.qty}</span>
              <span>{t.value}</span>
            </div>
            {t.lines.map(([desc, qty, value], i) => (
              <div key={desc} className={clsx("oo-prow oo-prow-3", i === 2 && "oo-rest")}>
                <span>{desc}</span>
                <span>{qty}</span>
                <span>{value}</span>
              </div>
            ))}
            <p className="oo-pnet">
              <span>{t.invValueK}</span>
              <b className="oo-hl" style={at(3)}>
                {t.invValue}
              </b>
            </p>
            <p className="oo-pnet">
              <span>{t.grossK}</span>
              <b className="oo-hl" style={at(4)}>
                {t.grossInv}
              </b>
            </p>
          </div>
          <div className="oo-sheet oo-sheet-b">
            <div className="oo-paper-top">
              <i className="oo-logo" />
              <p>
                <b>{t.pl}</b>
                {t.plNo}
              </p>
            </div>
            <div className="oo-prow oo-prow-pl oo-phead oo-rest">
              <span>{t.pallets}</span>
              <span>{t.contents}</span>
              <span>{t.grossKg}</span>
            </div>
            {t.packs.map(([pallets, contents, kg]) => (
              <div key={pallets} className="oo-prow oo-prow-pl oo-rest">
                <span>{pallets}</span>
                <span>{contents}</span>
                <span>{kg}</span>
              </div>
            ))}
            <p className="oo-pnet">
              <b className="oo-hl" style={at(9)}>
                {t.packages}
              </b>
              <b className="oo-hl" style={at(9)}>
                {t.grossPl}
              </b>
            </p>
          </div>
        </div>
      </div>

      {/* 3. The customs data: prepared, checked, then approved. */}
      <div className="oo-obj" data-oo="erp">
        <div className="oo-win oo-erp oo-customs">
          <Bar title={t.sys} sub={t.sysDoc}>
            <Status draft={t.draft} approved={t.approved} />
          </Bar>
          <div className="oo-form">
            {fields.map(([label, value], i) => (
              <div key={label} className="oo-fline" style={at(i)}>
                {i === FLAG && <i className="oo-flag" />}
                <div className="oo-frow">
                  <span>{label}</span>
                  <b>
                    <i>{i === FLAG ? <Swap before={value} after={t.grossPl} /> : value}</i>
                  </b>
                  <span className="oo-chk">
                    {i === FLAG ? (
                      <>
                        <em className="oo-diff">
                          ≠ <u>{t.plShort} </u>
                          {t.grossPl}
                        </em>
                        <i className="oo-ok oo-ok-late">
                          <Tick />
                        </i>
                      </>
                    ) : (
                      <i className="oo-ok">
                        <Tick />
                      </i>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="oo-enet">
            <span>{t.fieldCount}</span>
            <span>{t.fromDocs}</span>
          </p>
        </div>
      </div>

      {/* 4. The one thing that needs a person. */}
      <div className="oo-obj" data-oo="card">
        <DecisionCard
          needs={t.needs}
          approved={t.approved}
          heading={t.shipment}
          ok={t.cardOk}
          open={t.cardOpen}
          settled={t.cardSettled}
          keep={t.keep}
          use={t.use}
          approve={t.approve}
        />
      </div>

      {/* 5. What is prepared once the declarant has approved. */}
      <div className="oo-obj" data-oo="outs">
        <div className="oo-outs">
          <OutCard order={0} kicker={t.customsK} heading={t.shipment} sub={t.customsSub} chip={t.ready} tone="green" />
          <OutCard order={1} kicker={t.logK} heading={t.logHead} sub={t.logSub} chip={t.saved} tone="gold" />
          <ReplyCard order={2} to={t.replyTo} drafted={t.drafted} body={t.replyBody} send={t.send} />
        </div>
      </div>
    </StoryFrame>
  );
}
