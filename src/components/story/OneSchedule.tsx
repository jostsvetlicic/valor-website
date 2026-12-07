import StoryFrame, { type StoryCopy } from "@/components/story/StoryFrame";
import { at, Bar, DecisionCard, MailWindow, OutCard, ReplyCard, Status, Swap, Tick } from "@/components/story/parts";
import type { Dict, Locale } from "@/i18n";

/**
 * The example call-off, the same one as the "Delivery schedule change"
 * sample in the interactive demo (content/demo.ts): part 4471-A, weeks 42 to
 * 46. Week 43 is up by 240 pieces and the delivery of week 45 moves to week
 * 46. [week, planned quantity, new quantity]. Example data, shown as such on
 * the page.
 */
const WEEKS: [number, number, number][] = [
  [42, 1200, 1200],
  [43, 1200, 1440],
  [44, 1000, 1000],
  [45, 1000, 0],
  [46, 0, 1000],
];
const TOTAL_PLAN = WEEKS.reduce((sum, [, plan]) => sum + plan, 0);
const TOTAL_NEW = WEEKS.reduce((sum, [, , next]) => sum + next, 0);
/** The call-off's running total after each week. */
const CUMULATIVE = WEEKS.map((_, i) => WEEKS.slice(0, i + 1).reduce((sum, [, , next]) => sum + next, 0));

type Copy = StoryCopy & {
  // The email.
  mail: string;
  sender: string;
  subject: string;
  from: string;
  mailText: string;
  file: string;
  inbox: [string, string, string][];
  // The call-off on paper.
  doc: string;
  docNo: string;
  custK: string;
  partK: string;
  week: string;
  qty: string;
  cum: string;
  total: string;
  pcs: string;
  // The delivery plan in the ERP.
  erp: string;
  erpDoc: string;
  draft: string;
  approved: string;
  part: string;
  weeksK: string;
  weeksV: string;
  inPlan: string;
  newCall: string;
  weekCount: string;
  // The decision.
  needs: string;
  callOff: string;
  cardOk: string;
  cardOpen: [string, string];
  cardSettled: [string, string];
  keep: string;
  use: string;
  approve: string;
  // What is prepared.
  planK: string;
  planHead: string;
  planSub: string;
  updated: string;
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
    title: "Follow one schedule change.",
    intro: "Today your planner compares the new schedule with the old one, week by week. This is the same change with VALOR.",
    steps: [
      "Wednesday, 06:50. A customer changes the delivery schedule.",
      "VALOR reads the new call-off.",
      "It compares it with the plan in your ERP.",
      "It shows only what changed. Three weeks differ.",
      "Your planner decides and approves.",
      "The plan is updated and the confirmation is drafted.",
    ],
    approveLine: "A person on your team approves everything. Nothing reaches your ERP or the customer without them.",
    mail: "Mail",
    sender: "Customer D",
    subject: "Call-off 4471-A, updated",
    from: "Logistics, Customer D",
    mailText: "Please see the updated delivery schedule for part 4471-A, weeks 42 to 46.",
    file: "Call-off_4471-A.pdf",
    inbox: [
      ["Customer K", "Please confirm order 2026-0877", "06:12"],
      ["Customer D", "Material certificate for batch 3120", "Tue"],
      ["Supplier M", "Delivery note 55018", "Tue"],
    ],
    doc: "DELIVERY SCHEDULE",
    docNo: "Call-off 4471-A",
    custK: "Customer",
    partK: "Part:",
    week: "Week",
    qty: "Quantity",
    cum: "Cumulative",
    total: "Total",
    pcs: "pcs",
    erp: "ERP",
    erpDoc: "Delivery plan",
    draft: "Draft · prepared by VALOR",
    approved: "Approved",
    part: "Part",
    weeksK: "Weeks",
    weeksV: "42 to 46",
    inPlan: "In your plan",
    newCall: "New call-off",
    weekCount: "5 weeks",
    needs: "Needs a person",
    callOff: "Call-off 4471-A",
    cardOk: "2 of 5 weeks are unchanged",
    cardOpen: ["Week 43: 240 pieces more", "Week 45 moves to week 46, same quantity."],
    cardSettled: ["Both changes accepted", "Week 43: 1,440 · week 46: 1,000"],
    keep: "Ask customer",
    use: "Accept both",
    approve: "Approve plan",
    planK: "Planning · Delivery plan",
    planHead: "Part 4471-A",
    planSub: "Weeks 43, 45 and 46 updated",
    updated: "Updated",
    logK: "Log",
    logHead: "3 changes recorded",
    logSub: "What was read, what changed, who approved",
    saved: "Saved",
    replyTo: "Confirmation to Customer D",
    drafted: "Drafted by VALOR",
    replyBody: "Thank you for the updated call-off for part 4471-A. We confirm 1,440 pieces for week 43 and 1,000 pieces for week 46.",
    send: "Approve and send",
  },
  sl: {
    title: "Spremljajte eno spremembo plana.",
    intro: "Danes vaš planer novi plan primerja s starim, teden za tednom. To je ista sprememba z VALOR.",
    steps: [
      "Sreda, 06:50. Kupec spremeni plan dobav.",
      "VALOR prebere novi odpoklic.",
      "Primerja ga s planom v vašem ERP.",
      "Pokaže samo, kaj se je spremenilo. Trije tedni odstopajo.",
      "Odloči in potrdi vaš planer.",
      "Plan je posodobljen, potrditev je v osnutku.",
    ],
    approveLine: "Vse potrdi oseba iz vaše ekipe. Brez nje nič ne pride v ERP ali do kupca.",
    mail: "Pošta",
    sender: "Kupec D",
    subject: "Odpoklic 4471-A, posodobljen",
    from: "Logistika, Kupec D",
    mailText: "V prilogi je posodobljen plan dobav za del 4471-A, tedni od 42 do 46.",
    file: "Odpoklic_4471-A.pdf",
    inbox: [
      ["Kupec K", "Prosimo za potrditev naročila 2026-0877", "06:12"],
      ["Kupec D", "Certifikat materiala za šaržo 3120", "tor"],
      ["Dobavitelj M", "Dobavnica 55018", "tor"],
    ],
    doc: "PLAN DOBAV",
    docNo: "Odpoklic 4471-A",
    custK: "Kupec",
    partK: "Del:",
    week: "Teden",
    qty: "Količina",
    cum: "Kumulativa",
    total: "Skupaj",
    pcs: "kos",
    erp: "ERP",
    erpDoc: "Plan dobav",
    draft: "Osnutek · pripravil VALOR",
    approved: "Potrjeno",
    part: "Del",
    weeksK: "Tedni",
    weeksV: "42 do 46",
    inPlan: "V vašem planu",
    newCall: "Novi odpoklic",
    weekCount: "5 tednov",
    needs: "Potrebuje človeka",
    callOff: "Odpoklic 4471-A",
    cardOk: "2 od 5 tednov sta nespremenjena",
    cardOpen: ["Teden 43: 240 kosov več", "Teden 45 se premakne v teden 46, ista količina."],
    cardSettled: ["Obe spremembi sprejeti", "Teden 43: 1.440 · teden 46: 1.000"],
    keep: "Vprašaj kupca",
    use: "Sprejmi oboje",
    approve: "Potrdi plan",
    planK: "Planiranje · Plan dobav",
    planHead: "Del 4471-A",
    planSub: "Tedni 43, 45 in 46 posodobljeni",
    updated: "Posodobljeno",
    logK: "Dnevnik",
    logHead: "3 spremembe zabeležene",
    logSub: "Kaj je bilo prebrano, kaj spremenjeno, kdo je potrdil",
    saved: "Shranjeno",
    replyTo: "Potrditev kupcu D",
    drafted: "Pripravil VALOR",
    replyBody: "Hvala za posodobljen odpoklic za del 4471-A. Potrjujemo 1.440 kosov za teden 43 in 1.000 kosov za teden 46.",
    send: "Potrdi in pošlji",
  },
};

/** 1440 -> "1,440" (en) or "1.440" (sl), without relying on the runtime's locale data. */
function count(n: number, locale: Locale): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, locale === "sl" ? "." : ",");
}

/**
 * Manufacturing suppliers, shown on one schedule change: the customer's
 * updated call-off arrives by email, VALOR reads it and sets it next to the
 * plan in the ERP, marks the three weeks that differ, the planner decides,
 * and the plan and a confirmation to the customer are ready. Same board,
 * frame and scroll driver as the order story on the homepage.
 */
export default function OneSchedule({ locale = "en", id = "story" }: { locale?: Locale; id?: string }) {
  const t = copy[locale];
  const n = (v: number) => count(v, locale);

  return (
    <StoryFrame id={id} locale={locale} copy={t} className="oo-sched">
      {/* 1. The email. */}
      <div className="oo-obj" data-oo="mail">
        <MailWindow
          app={t.mail}
          sender={t.sender}
          time="06:50"
          subject={t.subject}
          from={t.from}
          text={t.mailText}
          files={[[t.file, "58 KB"]]}
          inbox={t.inbox}
        />
      </div>

      {/* 2. The attached call-off, as a sheet of paper. */}
      <div className="oo-obj" data-oo="paper">
        <div className="oo-paper oo-paper-sched">
          <i className="oo-scan" />
          <div className="oo-paper-top">
            <i className="oo-logo" />
            <p>
              <b>{t.doc}</b>
              {t.docNo}
            </p>
          </div>
          <p className="oo-lbl">{t.custK}</p>
          <p className="oo-cust">
            <span className="oo-hl" style={at(-2)}>
              {t.sender}
            </span>
          </p>
          <i className="oo-addr" />
          <i className="oo-addr oo-addr-2" />
          <p className="oo-deliver">
            {t.partK}{" "}
            <b className="oo-hl" style={at(-1)}>
              4471-A
            </b>
          </p>
          <div className="oo-prow oo-prow-s oo-phead">
            <span>{t.week}</span>
            <span>{t.qty}</span>
            <span>{t.cum}</span>
          </div>
          {WEEKS.map(([week, , next], i) => (
            <div key={week} className="oo-prow oo-prow-s" style={at(i * 1.6)}>
              <span>
                <i className="oo-hl">{week}</i>
              </span>
              <span>
                <i className="oo-hl">{n(next)}</i>
              </span>
              <span>{n(CUMULATIVE[i])}</span>
            </div>
          ))}
          <p className="oo-pnet">
            <span>{t.total}</span>
            <b>
              {n(TOTAL_NEW)} {t.pcs}
            </b>
          </p>
        </div>
      </div>

      {/* 3. The delivery plan in the ERP: planned, new, and what differs. */}
      <div className="oo-obj" data-oo="erp">
        <div className="oo-win oo-erp oo-plan">
          <Bar title={t.erp} sub={t.erpDoc}>
            <Status draft={t.draft} approved={t.approved} />
          </Bar>
          <div className="oo-fields oo-fields-3">
            {[
              [t.custK, t.sender],
              [t.part, "4471-A"],
              [t.weeksK, t.weeksV],
            ].map(([label, value], i) => (
              <p key={label} className="oo-field" style={at(i)}>
                <span>{label}</span>
                <b>
                  <i>{value}</i>
                </b>
              </p>
            ))}
          </div>
          <div className="oo-erow oo-ehead oo-wrow">
            <span>{t.week}</span>
            <span>{t.inPlan}</span>
            <span>{t.newCall}</span>
            <span />
          </div>
          {WEEKS.map(([week, plan, next], i) => {
            const changed = plan !== next;
            const delta = next - plan;
            return (
              <div key={week} className="oo-eline" style={at(i)}>
                {changed && <i className="oo-flag" />}
                <div className="oo-erow oo-wrow">
                  <span>{week}</span>
                  <span>{changed ? <Swap before={n(plan)} after={n(next)} /> : n(plan)}</span>
                  <span className="oo-fill">{changed ? <b>{n(next)}</b> : n(next)}</span>
                  <span className="oo-chk">
                    {changed ? (
                      <>
                        <em className="oo-diff">
                          {delta > 0 ? "+" : "−"}
                          {n(Math.abs(delta))}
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
            );
          })}
          <p className="oo-enet">
            <span>{t.weekCount}</span>
            <span>
              {t.total}
              <b>
                <Swap before={n(TOTAL_PLAN)} after={n(TOTAL_NEW)} />
              </b>
              {t.pcs}
            </span>
          </p>
        </div>
      </div>

      {/* 4. The one thing that needs a person. */}
      <div className="oo-obj" data-oo="card">
        <DecisionCard
          needs={t.needs}
          approved={t.approved}
          heading={t.callOff}
          ok={t.cardOk}
          open={t.cardOpen}
          settled={t.cardSettled}
          keep={t.keep}
          use={t.use}
          approve={t.approve}
        />
      </div>

      {/* 5. What is prepared once the planner has approved. */}
      <div className="oo-obj" data-oo="outs">
        <div className="oo-outs">
          <OutCard order={0} kicker={t.planK} heading={t.planHead} sub={t.planSub} chip={t.updated} tone="green" />
          <OutCard order={1} kicker={t.logK} heading={t.logHead} sub={t.logSub} chip={t.saved} tone="gold" />
          <ReplyCard order={2} to={t.replyTo} drafted={t.drafted} body={t.replyBody} send={t.send} />
        </div>
      </div>
    </StoryFrame>
  );
}
