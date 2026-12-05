import { Link, useParams } from "react-router-dom";
import { lessonsData } from "../data/lessonsData";
import "./LessonDetail.css";
import HighLevelBridge from "./HighLevelBridge";

function LessonDetail() {
  const { lessonId } = useParams();

  const lesson = lessonsData.find(
    (item) => item.id === lessonId
  );

  if (!lesson) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Το μάθημα δεν βρέθηκε</h2>

        <Link to="/lessons">
          ⬅ Επιστροφή στα Μαθήματα
        </Link>
      </div>
    );
  }

  const renderOpenerRebidLesson = () => (
    <div className="rebid-lesson">
      <p className="rebid-kicker">{lesson.lessonNumber} - {lesson.category}</p>
      <p className="rebid-subtitle">{lesson.subtitle}</p>

      <div className="rebid-resources" aria-label="Υλικό μαθήματος">
        <a href={lesson.pdf} target="_blank" rel="noreferrer">Ανοιγμα PDF</a>
        <a href={lesson.cheatSheet} target="_blank" rel="noreferrer">Προβολή PNG σκονακιού</a>
      </div>

      <div className="rebid-strengths">
        {lesson.strengthLevels.map((level) => (
          <div className="rebid-strength" key={level.range}>
            <strong>{level.range}</strong>
            <span>{level.label}</span>
          </div>
        ))}
      </div>

      <section className="rebid-matrix" aria-labelledby="rebid-matrix-title">
        <h2 id="rebid-matrix-title">Το βασικο σκονακι</h2>
        <div className="rebid-matrix-head" aria-hidden="true">
          <span>Κατανομή</span><span>12-14</span><span>15-17</span><span>18-21</span>
        </div>
        {lesson.rebidMatrix.map((row) => (
          <div className="rebid-matrix-row" key={row.label}>
            <h3>{row.label}</h3>
            <div><b>12-14</b><span>{row.weak}</span></div>
            <div><b>15-17</b><span>{row.medium}</span></div>
            <div><b>18-21</b><span>{row.strong}</span></div>
          </div>
        ))}
      </section>

      <div className="rebid-cases">
        {lesson.rebidCases.map((item) => (
          <section className="rebid-case" key={item.number}>
            <h2>{item.number}. {item.title}</h2>
            <div className="rebid-examples">
              {item.examples.map((example) => (
                <article key={example.range}>
                  <span className="rebid-range">{example.range}</span>
                  <p>{example.rule}</p>
                  <p className="rebid-hand">{example.hand}</p>
                  <p className="rebid-auction">{example.auction}</p>
                </article>
              ))}
            </div>
            <p className="rebid-takeaway"><strong>Τι να θυμάμαι:</strong> {item.takeaway}</p>
          </section>
        ))}
      </div>

      <section className="rebid-remember">
        <h2>ΤΙ ΝΑ ΘΥΜΑΜΑΙ</h2>
        <ol>
          <li>Πόσους πόντους έχω;</li><li>Έχω fit;</li><li>Έχω ομαλή κατανομή;</li><li>Έχω δεύτερο χρώμα;</li><li>Έχω μόνο ένα μακρύ χρώμα;</li>
        </ol>
        <p>Και μετά επιλέγω το σωστό ύψος της επαναδήλωσης.</p>
        <div className="rebid-memory-line"><b>12-14 → ΟΙΚΟΝΟΜΙΚΑ</b><b>15-17 → ΣΥΧΝΑ ΠΗΔΗΜΑ</b><b>18-21 → ΙΣΧΥΡΗ ΕΠΑΝΑΔΗΛΩΣΗ</b></div>
      </section>
    </div>
  );

  const renderResponderSecondBidLesson = () => (
    <div className="responder-second-bid-lesson">
      <p className="rebid-kicker">{lesson.lessonNumber} - {lesson.category}</p>
      <p className="rebid-subtitle">{lesson.subtitle}</p>

      <div className="rebid-resources" aria-label="Υλικό μαθήματος">
        <a href={lesson.document} target="_blank" rel="noreferrer">Άνοιγμα πλήρους μαθήματος</a>
      </div>

      <section className="second-bid-summary" aria-labelledby="second-bid-summary-title">
        <h2 id="second-bid-summary-title">Τα βασικά σε έναν πίνακα</h2>
        <div className="second-bid-table-wrap">
          <table className="second-bid-table">
            <thead>
              <tr><th>Κατάσταση</th><th>Δεύτερη απάντηση</th><th>Τι δείχνει</th></tr>
            </thead>
            <tbody>
              {lesson.secondBidTable.map((row) => (
                <tr key={row.situation}>
                  <td data-label="Κατάσταση">{row.situation}</td>
                  <td data-label="Δεύτερη απάντηση">{row.action}</td>
                  <td data-label="Τι δείχνει">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rebid-remember">
        <h2>ΤΙ ΝΑ ΘΥΜΑΜΑΙ</h2>
        <ol>{lesson.secondBidReminders.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
    </div>
  );

  const renderPreferenceLesson = () => (
    <div className="preference-lesson">
      <p className="rebid-subtitle">{lesson.subtitle}</p>

      <div className="rebid-resources" aria-label="Υλικό μαθήματος">
        <a href={lesson.document} target="_blank" rel="noreferrer">Άνοιγμα μαθήματος δασκάλου</a>
      </div>

      <section className="preference-key-rule" aria-labelledby="preference-key-rule-title">
        <h2 id="preference-key-rule-title">Ο βασικός κανόνας</h2>
        <p>
          Όταν ο responder έχει ήδη δείξει αδύνατο χέρι, η επαναφορά στο πρώτο
          χρώμα του opener είναι συχνά απλή <strong>ΠΡΟΤΙΜΗΣΗ</strong> και όχι πρόσθετη δύναμη ή
          εγγύηση πλήρους fit.
        </p>
      </section>

      <div className="preference-rules-grid">
        {lesson.preferenceRules.map((rule) => (
          <section className="preference-rule" key={rule.title}>
            <h2>{rule.title}</h2>
            <p>{rule.text}</p>
          </section>
        ))}
      </div>

      <section className="preference-examples" aria-labelledby="preference-examples-title">
        <h2 id="preference-examples-title">Πρακτικά παραδείγματα</h2>
        <div className="preference-example-grid">
          {lesson.preferenceExamples.map((example) => (
            <article key={example.title}>
              <h3>{example.title}</h3>
              <p className="preference-auction">{example.auction}</p>
              <p>{example.explanation}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="preference-quick-guide" aria-labelledby="preference-quick-guide-title">
        <h2 id="preference-quick-guide-title">ΠΡΟΤΙΜΗΣΗ — QUICK GUIDE</h2>
        <div className="preference-quick-list">
          {lesson.preferenceQuickGuide.map((item) => (
            <p key={item.cue}><strong>{item.cue}:</strong><span>→ {item.action}</span></p>
          ))}
        </div>
      </section>
    </div>
  );

  const renderPenaltyDoubleLesson = () => (
    <div className="penalty-double-lesson">
      <p className="rebid-subtitle">{lesson.subtitle}</p>
      <section className="penalty-system-note"><strong>Σύστημα ζευγαριού:</strong> {lesson.systemNote}</section>

      <section className="penalty-section">
        <h2>Double δεν σημαίνει πάντα τιμωρία</h2>
        <div className="penalty-meaning-grid">{lesson.doubleMeanings.map(([name, meaning]) => <article key={name}><h3>{name}</h3><p>{meaning}</p></article>)}</div>
      </section>

      <div className="penalty-rule-grid">{lesson.decisionRules.map((rule) => <section key={rule.title}><h2>{rule.title}</h2><ul>{rule.bullets.map((item) => <li key={item}>{item}</li>)}</ul></section>)}</div>

      <section className="penalty-section">
        <h2>Vulnerability και πραγματικό penalty score</h2>
        <div className="penalty-table-wrap"><table><thead><tr><th>Αποτέλεσμα</th><th>Χωρίς Double</th><th>Με Double</th></tr></thead><tbody>{lesson.scoringRows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
      </section>

      <div className="penalty-format-grid">{lesson.formatNotes.map((item) => <section key={item.title}><h2>{item.title}</h2><p>{item.text}</p></section>)}</div>

      <section className="penalty-quick-guide"><h2>ΚΟΝΤΡ ΤΙΜΩΡΙΑΣ — QUICK CHECK</h2><ol>{lesson.quickChecklist.map((item) => <li key={item}>{item}</li>)}</ol><p><strong>Μνήμη:</strong> Ατού + λεβέ + θέση ονέρ + vulnerability + scoring. Αν λείπει ένα από αυτά, ξανασκέψου πριν πεις Double.</p></section>

      <section className="penalty-resources"><h2>Προπόνηση Νίκου–Μιχάλη</h2><p>24 τυφλές διανομές με σταθερό North = Νίκος και South = Μιχάλης. Τα live PBN/LIN δεν αποκαλύπτουν τη λύση.</p><div>{lesson.trainingResources.map((item) => <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>)}</div></section>
    </div>
  );

  return (
    <div className="lesson-detail-page">
      <Link
        to="/lessons"
        style={{
          color: "#ffffff",
          textDecoration: "none",
          fontSize: "18px",
        }}
      >
        ⬅ Επιστροφή στα Μαθήματα
      </Link>

      <h1
        style={{
          textAlign: "center",
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >
        {lesson.title}
      </h1>

      {lesson.structuredType === "openerRebid" ? renderOpenerRebidLesson()
        : lesson.structuredType === "responderSecondBid" ? renderResponderSecondBidLesson()
        : lesson.structuredType === "preference" ? renderPreferenceLesson()
        : lesson.structuredType === "highLevelBridge" ? <HighLevelBridge />
        : lesson.structuredType === "penaltyDouble" ? renderPenaltyDoubleLesson()
        : lesson.rules ? (
        <>
          <p className="lesson-introduction">{lesson.introduction}</p>

          {lesson.resources?.length > 0 && (
            <div className="rebid-resources" aria-label="Υλικό μαθήματος">
              {lesson.resources.map(({ label, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
              ))}
            </div>
          )}

          <div className="lesson-rules-grid">
            {lesson.rules.map((rule) => (
              <section className="lesson-rule-card" key={rule.title}>
                <div className="lesson-rule-heading">
                  <span className="lesson-rule-number" aria-hidden="true">
                    {rule.number}
                  </span>
                  <h2>{rule.title}</h2>
                </div>

                <p>{rule.text}</p>

                {rule.example && (
                  <p className="lesson-rule-example">
                    <strong>Παράδειγμα:</strong> {rule.example}
                  </p>
                )}

                <p className="lesson-rule-takeaway">
                  <strong>Τι να θυμάμαι:</strong> {rule.takeaway}
                </p>
              </section>
            ))}
          </div>
        </>
      ) : (
        lesson.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={lesson.title}
            className="lesson-detail-image"
          />
        ))
      )}
    </div>
  );
}

export default LessonDetail;
