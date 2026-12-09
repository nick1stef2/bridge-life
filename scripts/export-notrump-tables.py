import json
import re
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Table, TableStyle

root = Path(__file__).resolve().parents[1]
data = subprocess.check_output(["node", "--input-type=module", "-e", """
import {responseAfterNotrump, competition, fiveFive, teacherSections, conventionCards, bidColors} from './src/data/notrumpResponses.js';
const shapes = ['4–4', '5–4', '4–5', '6–4', '4–6', '5–5', '6–5', '5–6'];
const strengths = ['weak','invite','game','slam'];
console.log(JSON.stringify({competition, fiveFive, teacherSections, conventionCards, bidColors, shapes: shapes.map(shape => [shape,
 strengths.map(s => [responseAfterNotrump(1,shape,s), responseAfterNotrump(2,shape,s)])])}));
"""], cwd=root, encoding="utf-8")
data = json.loads(data)
pdfmetrics.registerFont(TTFont("Arial", "C:/Windows/Fonts/arial.ttf"))
pdfmetrics.registerFont(TTFont("ArialBold", "C:/Windows/Fonts/arialbd.ttf"))
body = ParagraphStyle("body", fontName="Arial", fontSize=12, leading=17, spaceAfter=8)
heading = ParagraphStyle("heading", parent=body, fontName="ArialBold", fontSize=17,
                         leading=23, textColor=colors.HexColor("#15354b"), keepWithNext=True)


def line(text, style=body):
    safe = escape(text.replace("–", "-"))
    def color_bid(match):
        bid = match[0]
        color = data["bidColors"][bid.lstrip("1234567")]
        return f'<font color="{color}"><b>{bid}</b></font>'
    return Paragraph(re.sub(r"[1-7]?(?:ΧΑ|NT|[♠♥♦♣])", color_bid, safe), style)


pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="ArialBold")


def grid(rows, tint="#edf3fb"):
    table = Table([[line(cell) for cell in row] for row in rows],
                  colWidths=[220, 220], repeatRows=1, hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor(tint)),
        ("LINEBELOW", (0, 0), (-1, -1), 0.4, colors.HexColor("#ccd9e3")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    table.spaceAfter = 9
    return table


def auction(calls):
    rows = [("Ανοίγων · 15-17 HCP", "Απαντών")]
    rows.extend((calls[i], calls[i + 1] if i + 1 < len(calls) else "-")
                for i in range(0, len(calls), 2))
    return KeepTogether([grid(rows)])


def footer(canvas, doc):
    canvas.setFont("Arial", 9)
    canvas.setFillColor(colors.HexColor("#23539b"))
    canvas.drawString(72, 21, "Bridge Life  /  Απαντήσεις σε 1ΧΑ και 2ΧΑ")
    canvas.drawRightString(A4[0] - 72, 21, str(doc.page))


story = [line("Απαντήσεις σε 1ΧΑ και 2ΧΑ", heading),
         line("Smolen, Stayman, Jacoby, Texas και Transfer στα μινέρ"),
         line("Περιεχόμενα", heading)]
for label, anchor in [("5-5 στα μαζέρ", "five"), ("Κάρτα συμβάσεων", "cards"),
                      ("Θεωρία και συμφωνίες", "theory"), ("Πίνακες 1ΧΑ / 2ΧΑ", "tables"),
                      ("Παρεμβολές", "competition")]:
    story.append(Paragraph(f'<link href="#{anchor}" color="#23539b">{label}</link>', body))
story.extend([PageBreak(), Paragraph('<a name="five"/>5-5 στα μαζέρ', heading),
         line("♠ ♠ ♠ ♠ ♠   ♥ ♥ ♥ ♥ ♥", heading),
         line("Μετά από 1ΧΑ χωρίς αντίπαλη παρεμβολή")]
)
for card, tint in zip(data["fiveFive"], ["#e2f2fa", "#ffecd7", "#e0f2e7"]):
    story.append(line(f"{card['points']} HCP - {card['label']}", heading))
    story.append(grid([(card["action"], f"{card['points']} HCP")], tint))
    story.extend(auction(calls) for calls in card["auctions"])
    story.append(line(card["next"]))
story.append(line("Μνημονικό: πρόσκληση πρώτα κούπες. Μανς πρώτα πίκες."))
story.extend([PageBreak(), Paragraph('<a name="cards"/>Κάρτα συμβάσεων', heading)])
for title, color, calls, note in data["conventionCards"]:
    story.append(Paragraph(f'<font color="{color}">{escape(title)}</font>', heading))
    if calls:
        story.append(auction(calls))
    story.append(line(note))
story.extend([PageBreak(), Paragraph('<a name="theory"/>Θεωρία και συμφωνίες', heading)])
for title, paragraphs in data["teacherSections"]:
    story.append(line(title, heading))
    story.extend(line(text) for text in paragraphs)
story.extend([PageBreak(), Paragraph('<a name="tables"/>Πίνακες ανά κατανομή', heading)])
for index, (shape, rows) in enumerate(data["shapes"]):
    if index:
        story.append(PageBreak())
    story.append(line("1ΧΑ 15-17 HCP / 2ΧΑ 20-21 HCP. Το 2ΧΑ είναι συμπληρωματική θεωρία προς επιβεβαίωση."))
    story.append(line(f"Μήκος ♠-♥ {shape}", heading))
    for (label, low, high, tint), (first, second) in zip([
        ("Αδύναμο", "0-7", "0-3", "#e2f2fa"), ("Πρόσκληση", "8-9", "4", "#ffecd7"),
        ("Μανς", "10+", "5+", "#e0f2e7"), ("Σλεμ", "έλεγχοι", "έλεγχοι", "#efe5fa")
    ], rows):
        story.append(grid([(f"{label} · 1ΧΑ / {low}", f"{label} · 2ΧΑ / {high}"), (first, second)], tint))
story.extend([PageBreak(), Paragraph('<a name="competition"/><font color="#9c2538">Παρεμβολές · Προς έγκριση</font>', heading)])
story.extend(line(text) for text in data["competition"].values())
story.append(line("Πηγή διδαχθείσας θεωρίας: SMOLEN-TRANSFER, μάθημα δασκάλου. Οι ακριβείς συνέχειες μετά από υπεραποδοχή, το όριο 7 στα μινέρ και οι επεκτάσεις Texas προς σλεμ χρειάζονται επιβεβαίωση."))
path = root / "output/pdf/Notrump_Responses_Teacher_GR.pdf"
path.parent.mkdir(parents=True, exist_ok=True)
SimpleDocTemplate(str(path), pagesize=A4, topMargin=36, bottomMargin=36,
                  title="Bridge Life - Απαντήσεις σε 1ΧΑ και 2ΧΑ").build(story, onFirstPage=footer, onLaterPages=footer)
