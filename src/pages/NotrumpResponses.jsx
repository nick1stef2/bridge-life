import { useState } from "react";
import { Link } from "react-router-dom";
import { competition, responseAfterNotrump } from "../data/notrumpResponses";
import theory from "../assets/images/lessons/01_Theoria_1NT_2NT_GR.pdf?url";
import tables from "../assets/images/lessons/04_Pinakes_Stayman_Format.pdf?url";
import corrected from "../assets/images/lessons/Notrump_Responses_Corrected_GR.pdf?url";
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
    <p className="high-level-risk"><strong>ΠΡΟΣ ΕΓΚΡΙΣΗ.</strong> Το απλό Stayman στο 2ΧΑ, οι νέες συνέχειες, το Texas και το πρωτόκολλο παρεμβολών χρειάζονται επιβεβαίωση του ζευγαριού.</p>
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
        {["clean", "double"].includes(situation) && <p>{responseAfterNotrump(level, shape, strength)}</p>}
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
      <details><summary style={{color:"#a9d8ef"}}>Stayman · έρευνα τετράφυλλου</summary><p>Μετά από 1ΧΑ: 2♣. Μετά από 2ΧΑ: προτεινόμενο απλό 3♣. Άρνηση 2♦/3♦, θετική 2Μ/3Μ. Με δύο τετράφυλλα πρώτα κούπες. Μετά από 3♥, φυσικό 3♠ με τέσσερις πίκες χωρίς στήριξη. Το Puppet έχει διαφορετικές απαντήσεις.</p><Link to="/lesson/stayman">Μάθημα Stayman</Link></details>
      <details><summary style={{color:"#a1e2aa"}}>Jacoby · μεταφορά στο μακρύ</summary><p>1ΧΑ → 2♦ → 2♥ ή 2♥ → 2♠. Στο 2ΧΑ οι ίδιες μεταφορές γίνονται στο 3. Αδύναμο χέρι πασάρει στην αποδοχή, πρόσκληση ή μανς ακολουθούν ανάλογα με μήκος και πόντους. Δεν χρησιμοποιούμε super-accept στην πρόταση.</p><Link to="/lesson/transfer">Μάθημα Transfer</Link></details>
      <details><summary style={{color:"#d5b6ff"}}>Smolen · δηλώνω το κοντό</summary><p>1ΧΑ → 2♣ → 2♦ → 3♥ δείχνει 5♠–4♥. Το 3♠ δείχνει 4♠–5♥. Στο 2ΧΑ η προτεινόμενη έναρξη είναι 3♣ → 3♦. Και οι δύο συνέχειες είναι forcing μανς.</p><Link to="/lesson/smolen">Μάθημα Smolen</Link></details>
      <details><summary style={{color:"#ffd483"}}>Texas / Delayed Texas · 6+ και στάση στη μανς</summary><p>Με συμφωνία, 4♦ → 4♥ ή 4♥ → 4♠ μετά από 1ΧΑ ή 2ΧΑ. Στο Delayed Texas προηγείται Stayman και κανονική άρνηση. Η καθυστερημένη μεταφορά περιγράφει 6–4 στο προτεινόμενο σύστημα.</p></details>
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
      <p>Η ενότητα διορθώνει τις επαναλαμβανόμενες γενικές γραμμές: με 4–4 δεν ξεκινάμε Jacoby, και μετά το 2ΧΑ δεν υπάρχει πρόσκληση 2ΧΑ. Οι πίνακες της ενότητας είναι η έκδοση αναφοράς για αυτές τις περιπτώσεις.</p>
      {[[corrected, "Διορθωμένοι πίνακες"], [theory, "Θεωρία 1ΧΑ / 2ΧΑ (αρχικό)"], [tables, "Πίνακες Stayman (αρχικό)"]].map(([href, label]) => <p key={href}><a href={href} target="_blank" rel="noreferrer">{label} · Προβολή</a> · <a href={href} download>Λήψη PDF</a></p>)}
    </section>
  </div>;
}
