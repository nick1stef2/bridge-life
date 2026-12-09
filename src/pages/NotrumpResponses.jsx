import { useState } from "react";
import { bidColors, bidPattern, competition, conventionCards, fiveFive, responseAfterNotrump, teacherSections } from "../data/notrumpResponses";
import revised from "../assets/images/lessons/Notrump_Responses_Teacher_GR.pdf?url";
import "./HighLevelBridge.css";
import "./NotrumpResponses.css";

function Bids({ text }) {
  return text.split(bidPattern).map((part, index) => {
    const color = bidColors[part.replace(/^[1-7]/, "")];
    return color ? <strong key={index} className="nt-bid" style={{ color }}>{part}</strong> : part;
  });
}

function Auction({ calls, level = 1 }) {
  return <table className="nt-auction">
    <thead><tr><th>Ανοίγων <small>{level === 1 ? "15–17" : "20–21"} HCP</small></th><th>Απαντών</th></tr></thead>
    <tbody>{calls.filter((_, i) => i % 2 === 0).map((call, i) => <tr key={i}>
      <td><Bids text={call} /></td><td><Bids text={calls[i * 2 + 1] || "—"} /></td>
    </tr>)}</tbody>
  </table>;
}

const shapes = ["4–4", "5–4", "4–5", "6–4", "4–6", "5–5", "6–5", "5–6"];
const strengths = [
  ["weak", "Αδύναμο", "0–7", "0–3"],
  ["invite", "Οριακό", "8–9", "4"],
  ["game", "Μανς", "10+", "5+"],
  ["slam", "Σλεμ", "Αξίες και έλεγχοι", "Αξίες και έλεγχοι"],
];
const situations = {
  clean: "Χωρίς παρέμβαση",
  double: "Άμεσο κοντρ",
  natural: "Άμεση φυσική αγορά",
  artificial: "Άμεση τεχνητή αγορά",
  staymanDouble: "Κοντρ μετά το Stayman",
  staymanBid: "Χρώμα μετά το Stayman",
  transferDouble: "Κοντρ μετά το Transfer",
  transferBid: "Χρώμα μετά το Transfer",
};

export default function NotrumpResponses() {
  const [level, setLevel] = useState(1);
  const [shape, setShape] = useState("5–4");
  const [strength, setStrength] = useState("game");
  const [situation, setSituation] = useState("clean");
  return <div className="high-level-lesson nt-lesson">
    <p className="rebid-subtitle">Stayman – Transfer – Smolen – Texas · Με και χωρίς αντίπαλη παρεμβολή</p>
    <p>Βάση μελέτης είναι το μάθημα του δασκάλου για 1ΧΑ χωρίς παρεμβολή. Οι επεκτάσεις στο 2ΧΑ, οι ειδικές συνέχειες και το ανταγωνιστικό πρωτόκολλο είναι προς επιβεβαίωση.</p>
    <section className="high-level-panel" id="five-five">
      <h2>5–5 ΣΤΑ ΜΑΖΕΡ</h2>
      <p>Μετά από 1ΧΑ, χωρίς αντίπαλη παρεμβολή.</p>
      <p className="nt-suits"><Bids text="♠ ♠ ♠ ♠ ♠  ♥ ♥ ♥ ♥ ♥" /></p>
      <div className="nt-grid">
        {fiveFive.map(({ points, label, action, auctions, next }, i) => <article key={points} className="nt-card">
          <h3 className={`nt-strength nt-${strengths[i][0]}`}>{points} HCP · {label}</h3>
          <p><strong>{action}</strong></p>
          {auctions.map((auction) => <Auction key={auction.join()} calls={auction} />)}
          <p><Bids text={next} /></p>
        </article>)}
      </div>
      <p className="high-level-flow"><strong>Μνημονικό τρικ</strong><br />Πρόσκληση: πρώτα κούπες.<br />Μανς: πρώτα πίκες.</p>
    </section>
    <section className="high-level-panel">
      <h2>Γρήγορη αναζήτηση</h2>
      <div className="high-level-form">
        <label>Άνοιγμα<select value={level} onChange={(e) => setLevel(Number(e.target.value))}><option value={1}>1ΧΑ · 15–17</option><option value={2}>2ΧΑ · 20–21</option></select></label>
        <label>Μήκος ♠–♥<select value={shape} onChange={(e) => setShape(e.target.value)}>{shapes.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Δύναμη<select value={strength} onChange={(e) => setStrength(e.target.value)}>{strengths.map(([key, title, low, high]) => <option key={key} value={key}>{title} · {level === 1 ? low : high}</option>)}</select></label>
        <label>Παρέμβαση<select value={situation} onChange={(e) => setSituation(e.target.value)}>{Object.entries(situations).map(([key, title]) => <option key={key} value={key}>{title}</option>)}</select></label>
      </div>
      <div aria-live="polite">
        {competition[situation] && <p className="nt-warning"><Bids text={competition[situation]} /></p>}
        {situation === "clean" && <p><Bids text={responseAfterNotrump(level, shape, strength)} /></p>}
      </div>
    </section>
    <section className="high-level-panel">
      <h2>Συγκριτικοί πίνακες 1ΧΑ / 2ΧΑ</h2>
      {shapes.map((item) => <details key={item}>
        <summary className="nt-suits"><Bids text={item.split("–").map((n, i) => (i ? "♥ " : "♠ ").repeat(Number(n))).join(" · ")} /> <span>{item}</span></summary>
        {strengths.map(([key, title, low, high]) => <div key={key}>
          <h3 className={`nt-strength nt-${key}`}>{title}</h3>
          <div className="nt-grid">{[[1, low], [2, high]].map(([opening, points]) => <article key={opening} className="nt-card">
            <strong><Bids text={`${opening}ΧΑ`} /> · {opening === 1 ? "15–17" : "20–21"} HCP</strong>
            <p>Απαντών · {points}{key === "slam" ? "" : " HCP"}</p>
            {opening === 2 && <small className="nt-pending">Προς επιβεβαίωση</small>}
            <p><Bids text={responseAfterNotrump(opening, item, key)} /></p>
          </article>)}</div>
        </div>)}
      </details>)}
    </section>
    <section className="high-level-panel">
      <h2>Κάρτα συμφωνιών</h2>
      <div className="nt-grid">{conventionCards.map(([title, color, calls, note]) => <article className="nt-card" key={title}>
        <h3 className="nt-band" style={{ backgroundColor: color }}>{title}</h3>
        {calls.length > 0 && <Auction calls={calls} />}
        <p><Bids text={note} /></p>
      </article>)}</div>
      {teacherSections.map(([title, paragraphs]) => <details key={title}><summary>{title}</summary>{paragraphs.map(text => <p key={text}><Bids text={text} /></p>)}</details>)}
      <details><summary>Έρευνα σλεμ</summary><p>Συμφωνούμε ατού, ελέγχουμε άμεσες χανόμενες και πηγή λεβέ. Το κλασικό Blackwood, όταν έχει ξεκαθαριστεί το πλαίσιο, έχει απαντήσεις 5♣ 0/4, 5♦ 1, 5♥ 2, 5♠ 3. Χωρίς γνωστό φιτ, τα 4ΧΑ μπορούν να είναι ποσοτικά μόνο με συμφωνία.</p></details>
    </section>
    <section className="high-level-panel">
      <h2>Παρεμβολές και εξαιρέσεις · Προς έγκριση</h2>
      {Object.entries(competition).map(([key, text]) => <details key={key}><summary className="nt-warning">{situations[key]}</summary><p><Bids text={text} /></p></details>)}
      <p>Κοντρ μόνο στην τελευταία αντίπαλη αγορά που δεν έχει ήδη κοντραριστεί. Σιρκόντρ μόνο πάνω σε αντίπαλο κοντρ της δικής μας αγοράς, χωρίς νέα αγορά ενδιάμεσα.</p>
      <p>Φυσική ισχυρή παρέμβαση 1ΧΑ του συμπαίκτη: προτείνεται system-on μόνο με πάσο του επόμενου αντιπάλου. Προσαρμόζουμε τα όρια στο πραγματικό εύρος.</p>
      <p>Lebensohl για ενημέρωση: μετά από φυσική παρεμβολή στο 2 πάνω στο 1ΧΑ, το τεχνητό 2ΧΑ ζητά 3♣. Οι άμεσες και έμμεσες συνέχειες απαιτούν συμφωνία, ιδίως ως προς το κράτημα. Extended Smolen, Puppet και Lebensohl δεν υιοθετούνται αυτόματα.</p>
    </section>
    <section className="high-level-panel">
      <h2>PDF για μελέτη</h2>
      <p><a href={revised} target="_blank" rel="noreferrer">Προβολή αναθεωρημένου μαθήματος</a> · <a href={revised} download>Λήψη PDF</a></p>
    </section>
  </div>;
}
