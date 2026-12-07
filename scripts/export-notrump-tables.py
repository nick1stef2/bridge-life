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
import {responseAfterNotrump, competition} from './src/data/notrumpResponses.js';
const shapes = ['4–4', '5–4', '4–5', '6–4', '4–6', '5–5', '6–5', '5–6'];
const strengths = ['weak','invite','game','slam'];
console.log(JSON.stringify({competition, shapes: shapes.map(shape => [shape,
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


story = []
for index, (shape, rows) in enumerate(data["shapes"]):
    if index % 2 == 0:
        if index:
            story.append(PageBreak())
        story.extend([line("Απαντήσεις σε 1ΧΑ και 2ΧΑ", heading),
                      line("Διορθωμένοι πίνακες Bridge Life · ΠΡΟΣ ΕΓΚΡΙΣΗ")])
    story.append(line(f"Μήκος ♠-♥ {shape}", heading))
    for label, (first, second) in zip(
        ["Αδύναμο (0-7 / 0-3)", "Οριακό (8-9 / 4)", "Μανς (10+ / 5+)", "Σλεμ"], rows
    ):
        story.append(line(f"{label}. 1ΧΑ: {first}  2ΧΑ: {second}"))
story.extend([PageBreak(), line("Παρεμβολές · Προς έγκριση", heading)])
story.extend(line(text) for text in data["competition"].values())
story.append(line("Τα αρχικά PDF διατηρούνται. Για τις διορθωμένες επιλογές ανά κατανομή χρησιμοποίησε τους παρόντες πίνακες και την ενότητα του Bridge Life."))
path = root / "src/assets/images/lessons/Notrump_Responses_Corrected_GR.pdf"
SimpleDocTemplate(str(path), pagesize=A4, topMargin=36, bottomMargin=36,
                  title="Bridge Life - Διορθωμένοι πίνακες 1ΧΑ και 2ΧΑ").build(story)
