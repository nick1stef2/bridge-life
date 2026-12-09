import { useState } from "react";
import { competition, fiveFive, responseAfterNotrump, teacherSections } from "../data/notrumpResponses";
import revised from "../assets/images/lessons/Notrump_Responses_Teacher_GR.pdf?url";
import "./HighLevelBridge.css";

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
  return <div className="high-level-lesson">
    <p className="rebid-subtitle">Stayman – Transfer – Smolen – Texas · Με και χωρίς αντίπαλη παρεμβολή</p>
    <p>Βάση μελέτης είναι το μάθημα του δασκάλου για 1ΧΑ χωρίς παρεμβολή. Οι επεκτάσεις στο 2ΧΑ, οι ειδικές συνέχειες και το ανταγωνιστικό πρωτόκολλο είναι προς επιβεβαίωση.</p>
    <section className="high-level-panel" id="five-five">
      <h2>5–5 ΣΤΑ ΜΑΖΕΡ</h2>
      <p>Μετά από 1ΧΑ, χωρίς αντίπαλη παρεμβολή.</p>
      <div className="high-level-hand"><span aria-label="Πέντε πίκες">♠ ♠ ♠ ♠ ♠</span><span className="red-suit" aria-label="Πέντε κούπες">♥ ♥ ♥ ♥ ♥</span></div>
      <div className="high-level-form">
        {fiveFive.map(({ points, label, action, auctions, next }, i) => <article key={points} className="high-level-panel">
          <h3 className={i === 0 ? "confidence-0" : i === 1 ? "confidence-1" : "confidence-2"}>{points} HCP · {label}</h3>
          <p><strong>{action}</strong></p>
          {auctions.map((auction) => <table className="second-bid-table" key={auction.join()}><thead><tr><th>Ανοίγων</th><th>Απαντών</th></tr></thead><tbody>{[0, 2].map(start => <tr key={start}><td data-label="Ανοίγων">{auction[start]}</td><td data-label="Απαντών">{start === 2 ? <strong>{auction[start + 1]}</strong> : auction[start + 1]}</td></tr>)}</tbody></table>)}
          <p>{next}</p>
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
        {competition[situation] && <p className="high-level-risk">{competition[situation]}</p>}
        {situation === "clean" && <p>{responseAfterNotrump(level, shape, strength)}</p>}
      </div>
    </section>
    <section className="high-level-panel">
      <h2>Συγκριτικοί πίνακες 1ΧΑ / 2ΧΑ</h2>
      {shapes.map((item) => <details key={item}>
        <summary>♠–♥ {item}</summary>
        {strengths.map(([key, title, low, high]) => <div key={key}>
          <h3>{title}</h3>
          <p><strong>1ΧΑ · {low}</strong> — {responseAfterNotrump(1, item, key)}</p>
          <p><strong>2ΧΑ · {high}</strong> — {responseAfterNotrump(2, item, key)}</p>
        </div>)}
      </details>)}
    </section>
    <section className="high-level-panel">
      <h2>Κάρτα συμφωνιών</h2>
      <details><summary>Stayman και Smolen</summary><p>Μετά από 1ΧΑ: 2♣. Άρνηση 2♦, θετική 2♥/2♠ με τετράφυλλο μαζέρ. Με 5–4 και αξίες μανς μετά την άρνηση, 3♥ δείχνει πέντε πίκες και 3♠ πέντε κούπες. Με τρία στο μακρύ μαζέρ ο ανοίγων επιλέγει 4Μ, με δίφυλλο 3ΧΑ.</p></details>
      {teacherSections.map(([title, paragraphs]) => <details key={title}><summary>{title}</summary>{paragraphs.map(text => <p key={text}>{text}</p>)}</details>)}
      <details><summary>Έρευνα σλεμ</summary><p>Συμφωνούμε ατού, ελέγχουμε άμεσες χανόμενες και πηγή λεβέ. Το κλασικό Blackwood, όταν έχει ξεκαθαριστεί το πλαίσιο, έχει απαντήσεις 5♣ 0/4, 5♦ 1, 5♥ 2, 5♠ 3. Χωρίς γνωστό φιτ, τα 4ΧΑ μπορούν να είναι ποσοτικά μόνο με συμφωνία.</p></details>
    </section>
    <section className="high-level-panel">
      <h2>Παρεμβολές και εξαιρέσεις · Προς έγκριση</h2>
      {Object.entries(competition).map(([key, text]) => <details key={key}><summary className="high-level-risk">{situations[key]}</summary><p>{text}</p></details>)}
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
