import { useState } from "react";
import { scoreContract } from "../../scripts/lib/bridge-scoring.mjs";
import { chapters, defensiveValues, reminders } from "../data/highLevelBridge";
import { bidRank, exercises, showBid } from "../data/highLevelExercises";
import "./HighLevelBridge.css";

const vulNames = { None: "Κανείς", NS: "Βορράς–Νότος", EW: "Ανατολή–Δύση", Both: "Όλοι" };
const impThresholds = [20, 50, 90, 130, 170, 220, 270, 320, 370, 430, 500, 600, 750, 900, 1100, 1300, 1500, 1750, 2000, 2250, 2500, 3000, 3500, 4000];
const scores = (bid, declarerSide, tricks, vulnerability, doubled = 0) =>
  scoreContract({ level: Number(bid[0]), denomination: bid.slice(1), declarerSide, tricks, vulnerability, doubled });
const signed = (value) => value > 0 ? `+${value}` : String(value);
const imps = (difference) => Math.sign(difference) * impThresholds.filter((threshold) => Math.abs(difference) >= threshold).length;
const strains = ["C", "D", "H", "S", "NT"];
const contracts = Array.from({ length: 7 }, (_, index) => strains.map((suit) => `${index + 1}${suit}`)).flat();
const sources = [
  ["Karen Walker · Απόφαση στο επίπεδο 5", "https://www.kwbridge.com/5level.htm"],
  ["Karen Walker · LTT στις μερικές αγορές", "https://kwbridge.com/law.htm"],
  ["Larry Cohen · Law of Total Tricks", "https://larryco.com/bridge-articles/law-of-total-tricks"],
  ["Larry Cohen · Βαθμολογία κοντρέ και ρεκοντρέ", "https://www.larryco.com/bridge-articles/doubled-and-redoubled-contracts?p=true"],
  ["Andrew Robson · Five is for the other side", "https://www.andrewrobson.co.uk/article/articles/3631"],
  ["Andrew Robson · Πότε αποφεύγουμε το κοντρ τιμωρίας", "https://www.andrewrobson.co.uk/article/articles/653"],
  ["Larry Cohen · Double Trouble", "https://news.bridgebase.com/2024/02/09/double-trouble-by-larry-cohen/"],
  ["Bridge is for Everyone · Βίντεο για τον LTT", "https://www.youtube.com/watch?v=w5DERB4tLZY"],
  ["Peter Hollands · LTT σε ένα λεπτό", "https://www.youtube.com/watch?v=NClFDA2k3W8"],
];

function Table({ headers, rows }) {
  return <div className="high-level-table"><table>
    <thead><tr>{headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
  </table></div>;
}

function Hand({ hand }) {
  return <div className="high-level-hand" aria-label="Χέρι Βορρά">
    {hand.split(".").map((cards, i) => <span key={i} className={i === 1 || i === 2 ? "red-suit" : undefined}>
      {"♠♥♦♣"[i]} {cards.replaceAll("T", "10") || "–"}
    </span>)}
  </div>;
}

function Situation({ exercise }) {
  return <>
    <p>{exercise.format} · Κόκκινοι: {vulNames[exercise.vulnerability]} · Μοιράζει η Ανατολή</p>
    <div className="high-level-seats">
      {["Ανατολή", "Νότος", "Δύση", "Βορράς (εσύ)"].map((seat, i) =>
        <div key={seat}><strong>{seat}</strong><br />{i === 3 ? "?" : showBid(exercise.auction[i])}</div>)}
    </div>
    <Hand hand={exercise.hand} />
  </>;
}

function OutcomeTable({ contract, vulnerability, theirTricks, bid, ourTricks, bidDoubled = 1, reference }) {
  const options = [
    ["PASS", scores(contract, "EW", theirTricks, vulnerability)],
    ["DOUBLE", scores(contract, "EW", theirTricks, vulnerability, 1)],
    [`BID · ${showBid(bid)}${bidDoubled ? "Χ" : ""}`, scores(bid, "NS", ourTricks, vulnerability, bidDoubled)],
  ];
  return <Table headers={["Επιλογή", "Σκορ Β/Ν", ...(reference === undefined ? [] : ["IMPs vs άλλο τραπέζι"])]}
    rows={options.map(([action, score]) => [action, signed(score), ...(reference === undefined ? [] : [signed(imps(score - reference))])])} />;
}

function Solution({ exercise }) {
  const { answer, bid, reasoning, theirTricks, ourTricks, contract, vulnerability, auction } = exercise;
  return <div className="high-level-solution">
    <p><strong>Πρόταση: {answer === "BID" ? `BID ${showBid(bid)}` : answer}</strong>. {reasoning}</p>
    <p>{auction[1] === "Pass"
      ? "Ο Νότος πάσαρε. Η αγορά του δεν κατοχυρώνει αμυντική λεβέ ή φιτ."
      : "Η φυσική παρέμβαση του Νότου δείχνει μήκος στις πίκες. Δεν εγγυάται συγκεκριμένο ονέρ."}</p>
    <p>Υπόθεση σύγκρισης: {theirTricks} λεβέ Ανατολή–Δύση και {ourTricks} Βορράς–Νότος. Για να μπουν μία μέσα χρειάζονται {8 - Number(contract[0])} αμυντικές λεβέ. Το Χ προϋποθέτει συμφωνία τιμωρίας. Η νέα αγορά συγκρίνεται με πιθανό κοντρ των αντιπάλων.</p>
    <OutcomeTable {...exercise} />
    <p className="high-level-risk">Αν οι αντίπαλοι πάρουν μία λεβέ παραπάνω, το πάσο δίνει {signed(scores(contract, "EW", theirTricks + 1, vulnerability))} και το κοντρ {signed(scores(contract, "EW", theirTricks + 1, vulnerability, 1))}. Αν η δική μας αγορά πάρει μία λεβέ λιγότερη, κοντρέ γράφει {signed(scores(bid, "NS", ourTricks - 1, vulnerability, 1))}.</p>
    <p>Κριτήριο: {answer === "DOUBLE" ? "γρήγορες λεβέ και κόστος αν βγει" : answer === "BID" ? "γνωστό φιτ, έλεγχοι και κόστος αν πέσει" : "διατήρηση πιθανού συν και περιορισμός του κινδύνου"}.</p>
  </div>;
}

const order = [4, 9, 0, 11, 6, 2, 7, 5, 10, 3, 8, 1];
function Quiz() {
  const [level, setLevel] = useState(4);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const exercise = exercises[(level - 4) * 12 + order[index]];
  const choice = answers[exercise.id];
  return <>
    <p>Βλέπεις μόνο το χέρι του Βορρά. Οι λεβέ στις λύσεις είναι υποθέσεις για σύγκριση σεναρίων. Σε οριακές περιπτώσεις η τελική απόφαση εξαρτάται από τα δεδομένα που αλλάζουν την εκτίμηση.</p>
    <div className="high-level-actions">
      {[4, 5, 6].map((item) => <button key={item} type="button" aria-pressed={item === level} onClick={() => { setLevel(item); setIndex(0); }}>Επίπεδο {item}</button>)}
    </div>
    <article className="high-level-panel" aria-label="Τρέχουσα άσκηση">
      <h3>Άσκηση {index + 1} / 12</h3>
      <Situation exercise={exercise} />
      <div className="high-level-actions">
        {["PASS", "DOUBLE", "BID"].map((action) => <button type="button" key={action} aria-pressed={choice === action} onClick={() => setAnswers((previous) => ({ ...previous, [exercise.id]: action }))}>{action === "BID" ? `BID ${showBid(exercise.bid)}` : action}</button>)}
      </div>
      {choice && <><p role="status">Επέλεξες {choice}. {choice === exercise.answer ? "Συμφωνεί με την πρόταση του παραδείγματος." : "Σύγκρινε την επιλογή σου με το σκεπτικό και τα σκορ."}</p><Solution exercise={exercise} /></>}
    </article>
    <div className="high-level-actions">
      <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Προηγούμενη</button>
      <button type="button" disabled={index === 11} onClick={() => setIndex(index + 1)}>Επόμενη</button>
    </div>
  </>;
}

function Calculator() {
  const [contract, setContract] = useState("5D");
  const [bid, setBid] = useState("5H");
  const [vulnerability, setVulnerability] = useState("EW");
  const [theirTricks, setTheirTricks] = useState(11);
  const [ourTricks, setOurTricks] = useState(10);
  const [bidDoubled, setBidDoubled] = useState(1);
  const [reference, setReference] = useState("-600");
  const options = (values) => values.map((value) => <option key={value} value={value}>{showBid(value)}</option>);
  const tricks = Array.from({ length: 14 }, (_, value) => <option key={value}>{value}</option>);
  const legalBid = bidRank(bid) > bidRank(contract);
  const baseline = /^-?\d+$/.test(reference) ? Number(reference) : undefined;
  return <>
    <p>Όλα τα σκορ είναι από την πλευρά Βορρά–Νότου. Για τη σύγκριση IMP δώσε το σκορ αναφοράς με το ίδιο πρόσημο, δηλαδή το σκορ του Β/Ν στο άλλο τραπέζι. Το PASS/DOUBLE συγκρίνει το ίδιο συμβόλαιο με τις ίδιες λεβέ.</p>
    <div className="high-level-form">
      <label>Συμβόλαιο Α/Δ<select value={contract} onChange={(e) => setContract(e.target.value)}>{options(contracts)}</select></label>
      <label>Κόκκινοι<select value={vulnerability} onChange={(e) => setVulnerability(e.target.value)}>{Object.entries(vulNames).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></label>
      <label>Λεβέ Α/Δ<select value={theirTricks} onChange={(e) => setTheirTricks(Number(e.target.value))}>{tricks}</select></label>
      <label>Συμβόλαιο Β/Ν<select value={bid} onChange={(e) => setBid(e.target.value)}>{options(contracts)}</select></label>
      <label>Λεβέ Β/Ν<select value={ourTricks} onChange={(e) => setOurTricks(Number(e.target.value))}>{tricks}</select></label>
      <label>Θυσία με κοντρ<select value={bidDoubled} onChange={(e) => setBidDoubled(Number(e.target.value))}><option value={1}>Ναι</option><option value={0}>Όχι</option></select></label>
      <label>Σκορ άλλου τραπεζιού (Β/Ν)<input type="number" step="1" value={reference} onChange={(e) => setReference(e.target.value)} /></label>
    </div>
    {legalBid ? <OutcomeTable {...{ contract, bid, vulnerability, theirTricks, ourTricks, bidDoubled, reference: baseline }} />
      : <><p role="status">Επίλεξε αγορά Β/Ν υψηλότερη από το συμβόλαιο των αντιπάλων.</p><Table headers={["Επιλογή", "Σκορ Β/Ν"]} rows={[["PASS", signed(scores(contract, "EW", theirTricks, vulnerability))], ["DOUBLE", signed(scores(contract, "EW", theirTricks, vulnerability, 1))]]} /></>}
  </>;
}

function PrintGuide() {
  const [size, setSize] = useState("A4");
  return <>
    <div className="high-level-actions">
      <label>Μέγεθος <select value={size} onChange={(e) => setSize(e.target.value)}><option>A4</option><option>A5</option></select></label>
      <button type="button" onClick={() => window.print()}>Εκτύπωση ή αποθήκευση PDF</button>
    </div>
    <style media="print">{`@page { size: ${size}; margin: 11mm; }`}</style>
    <div className="high-level-print" data-size={size}>
      <h3>Κοντρ τιμωρίας · LTT · Θυσία</h3>
      <p>Για μελέτη και επανάληψη πριν από αγώνες.</p>
      <ol>{(size === "A5" ? reminders.slice(0, 12) : reminders).map((text) => <li key={text}>{text}</li>)}</ol>
      <PenaltyTable />
    </div>
  </>;
}

function PenaltyTable() {
  return <Table headers={["Μέσα κοντρέ", "Πράσινοι", "Κόκκινοι"]} rows={Array.from({ length: 6 }, (_, index) =>
    [index + 1, scores("4S", "NS", 9 - index, "None", 1), scores("4S", "NS", 9 - index, "NS", 1)])} />;
}

const workedExamples = { 2: exercises.slice(0, 6), 3: exercises.slice(12, 20), 4: exercises.slice(24, 30) };

export default function HighLevelBridge() {
  return <div className="high-level-lesson">
    <p className="rebid-subtitle">PASS, DOUBLE OR SACRIFICE?</p>
    <nav aria-label="Ευρετήριο κεφαλαίων"><ol>{chapters.map(([title], index) => <li key={title}><a href={`#high-level-${index + 1}`}>{title}</a></li>)}</ol></nav>
    {chapters.map(([title, paragraphs], index) =>
      <section className="high-level-panel" id={`high-level-${index + 1}`} key={title}>
        <h2>{index + 1}. {title}</h2>
        {paragraphs.map((text) => <p key={text}>{text}</p>)}
        {index === 1 && <Table headers={["Βεβαιότητα", "Συνδυασμός", "Εκτίμηση"]} rows={defensiveValues.map(([status, ...cells], i) => [<strong className={`defense-confidence confidence-${Math.floor(i / 2)}`}>{status}</strong>, ...cells])} />}
        {index === 3 && <p className="high-level-flow">Νόημα του Χ → Αμυντικές λεβέ → Δικό μας συμβόλαιο → Vulnerability → Σύγκριση σκορ → PASS / DOUBLE / BID</p>}
        {workedExamples[index]?.map((exercise, example) => <details key={exercise.id}>
          <summary>Παράδειγμα {example + 1} · {showBid(exercise.contract)}</summary><Situation exercise={exercise} /><Solution exercise={exercise} />
        </details>)}
        {index === 6 && <>
          <PenaltyTable />
          <Table headers={["Αν βγαίνει το αντίπαλο συμβόλαιο", "Πράσινοι αντίπαλοι", "Κόκκινοι αντίπαλοι"]}
            rows={["4S", "5D", "6S", "6NT", "7S"].map((bid) => [showBid(bid), scores(bid, "NS", Number(bid[0]) + 6, "None"), scores(bid, "NS", Number(bid[0]) + 6, "NS")])} />
        </>}
        {index === 8 && <PrintGuide />}
        {index === 9 && <Quiz />}
        {index === 10 && <Calculator />}
        {index === 11 && <ul>{sources.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>}
      </section>)}
  </div>;
}
