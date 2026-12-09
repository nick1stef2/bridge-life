import json
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate

root = Path(__file__).resolve().parents[1]
data = subprocess.check_output(["node", "--input-type=module", "-e", """
import {responseAfterNotrump, competition, fiveFive, teacherSections} from './src/data/notrumpResponses.js';
const shapes = ['4–4', '5–4', '4–5', '6–4', '4–6', '5–5', '6–5', '5–6'];
const strengths = ['weak','invite','game','slam'];
console.log(JSON.stringify({competition, fiveFive, teacherSections, shapes: shapes.map(shape => [shape,
 strengths.map(s => [responseAfterNotrump(1,shape,s), responseAfterNotrump(2,shape,s)])])}));
"""], cwd=root, encoding="utf-8")
data = json.loads(data)
pdfmetrics.registerFont(TTFont("Arial", "C:/Windows/Fonts/arial.ttf"))
pdfmetrics.registerFont(TTFont("ArialBold", "C:/Windows/Fonts/arialbd.ttf"))
body = ParagraphStyle("body", fontName="Arial", fontSize=12, leading=17, spaceAfter=8)
heading = ParagraphStyle("heading", parent=body, fontName="ArialBold", fontSize=17,
                         leading=23, textColor=colors.HexColor("#15354b"), keepWithNext=True)


def line(text, style=body):
    return Paragraph(escape(text.replace("–", "-")), style)


story = [line("Απαντήσεις σε 1ΧΑ και 2ΧΑ", heading),
         line("Smolen, Stayman, Jacoby, Texas και Transfer στα μινέρ"),
         line("5-5 στα μαζέρ ♠ ♠ ♠ ♠ ♠   ♥ ♥ ♥ ♥ ♥", heading),
         line("Μετά από 1ΧΑ χωρίς αντίπαλη παρεμβολή")]
for card in data["fiveFive"]:
    story.append(line(f"{card['points']} HCP - {card['label']}", heading))
    story.append(line(card["action"]))
    story.extend(line(" → ".join(auction)) for auction in card["auctions"])
    story.append(line(card["next"]))
story.append(line("Μνημονικό: πρόσκληση πρώτα κούπες. Μανς πρώτα πίκες."))
for title, paragraphs in data["teacherSections"]:
    story.append(line(title, heading))
    story.extend(line(text) for text in paragraphs)
story.append(PageBreak())
for index, (shape, rows) in enumerate(data["shapes"]):
    if index % 2 == 0:
        if index:
            story.append(PageBreak())
        story.extend([line("Απαντήσεις σε 1ΧΑ και 2ΧΑ", heading),
                      line("Συγκριτικοί πίνακες Bridge Life. Το 2ΧΑ είναι συμπληρωματική θεωρία προς επιβεβαίωση.")])
    story.append(line(f"Μήκος ♠-♥ {shape}", heading))
    for label, (first, second) in zip(
        ["Αδύναμο (0-7 / 0-3)", "Οριακό (8-9 / 4)", "Μανς (10+ / 5+)", "Σλεμ"], rows
    ):
        story.append(line(f"{label}. 1ΧΑ: {first}  2ΧΑ: {second}"))
story.extend([PageBreak(), line("Παρεμβολές · Προς έγκριση", heading)])
story.extend(line(text) for text in data["competition"].values())
story.append(line("Πηγή διδαχθείσας θεωρίας: SMOLEN-TRANSFER, μάθημα δασκάλου. Οι ακριβείς συνέχειες μετά από υπεραποδοχή, το όριο 7 στα μινέρ και οι επεκτάσεις Texas προς σλεμ χρειάζονται επιβεβαίωση."))
path = root / "output/pdf/Notrump_Responses_Teacher_GR.pdf"
path.parent.mkdir(parents=True, exist_ok=True)
SimpleDocTemplate(str(path), pagesize=A4, topMargin=36, bottomMargin=36,
                  title="Bridge Life - Διορθωμένοι πίνακες 1ΧΑ και 2ΧΑ").build(story)
