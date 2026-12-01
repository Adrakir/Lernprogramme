"""Run with python browser_matrix.py chromium|webkit [live]."""
import sys
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright, expect
from atelier_wege import pruefe_lernwege, pruefe_stationen

root = Path(__file__).resolve().parents[1]
folder = root / "dist" if (root / "dist").is_dir() else root

def live(page, base):
    response = page.goto(base + "#lernpass")
    assert response.ok
    expect(page.locator("#passTitle")).to_be_visible()
    for src in page.locator("script[src]").evaluate_all("(scripts)=>scripts.map(s=>s.src)"):
        assert page.request.get(src).ok, src
    pdf = page.request.get(base + "lernheft.pdf")
    assert pdf.ok and pdf.body().startswith(b"%PDF")
    for route, selector in [("farbkreis",".wheel"),("kreisstudio",".tafel-kreis"),("familie","#familyRound"),("unterricht","#stage h2")]:
        page.goto(base + "#" + route)
        expect(page.locator(selector).first).to_be_visible()

    page.goto(base + "#farbwerkstatt?thema=13")
    expect(page.get_by_label("Hinterster Hügel")).to_be_visible()
    page.goto(base + "farbduell.html")
    expect(page.get_by_label("Thema")).to_be_visible()
    page.locator("#start").click()
    expect(page.locator("[data-i]")).to_have_count(4)


def tab_to(page, target):
    """Exercise document tab order, including elements inside newly opened details."""
    for _ in range(220):
        if target.evaluate("(el)=>document.activeElement===el"):
            assert target.evaluate("(el)=>el.matches(':focus-visible')")
            return
        page.keyboard.press("Tab")
    raise AssertionError("Ziel in der Tabreihenfolge nicht erreichbar")

def check_green(page,base):
    page.goto(base+"#gruenversuch")
    expect(page.locator("#gruenLabor")).not_to_be_visible()
    page.locator("#gruenPlan").fill("Ein helles Grün für junge Blätter.")
    page.locator("#gruenStart").click()
    expect(page.locator("#gruenProbe")).to_have_css("background-color","rgb(56, 151, 95)")
    for field,value in {"gelbA":"1","blauA":"1","probeA":"Zu dunkel","aenderung":"Mehr Gelb","gelbB":"3","blauB":"1","wirkung":"B wirkt sonniger"}.items():
        page.locator("#"+field).fill(value)
    page.locator("#wahlProbe").select_option("B")
    expect(page.locator("#rezeptB")).to_have_text("3 Portionen Gelb + 1 Portion Blau")
    page.locator("#gruenVergleich").click()
    expect(page.locator("#gruenBilanz")).to_contain_text("B wirkt sonniger")
    page.goto(base+"#beobachten")
    expect(page.locator("#bogenEntdeckung")).to_contain_text("Mehr Gelb")
    page.locator("#bogenKriterien select").first.select_option(label="Selbstständig gezeigt")
    expect(page.locator("#bogenAuftrag")).to_contain_text("Verändere nur die Menge")
    page.locator("#bogenNotiz").fill("Begründet den Gelbanteil am zweiten Blatt.")
    page.locator("#bogenWerk").select_option(".2")
    expect(page.locator("#bogenNotiz")).to_have_value("")
    page.locator("#bogenNotiz").fill("Erklärt den dunklen Schatten.")
    page.evaluate("window.print=()=>{}")
    page.locator("#bogenDruck").click()
    expect(page.locator(".print-sheet")).to_contain_text("Erklärt den dunklen Schatten.")
    expect(page.locator(".print-sheet")).to_contain_text("Bild 2")
    page.evaluate("window.dispatchEvent(new Event('afterprint'))")
    page.locator("#bogenWerk").select_option("")
    expect(page.locator("#bogenNotiz")).to_have_value("Begründet den Gelbanteil am zweiten Blatt.")
    page.locator("#guestToggle").click()
    expect(page.locator("#bogenNotiz")).to_have_value("")
    page.goto(base+"#gruenversuch")
    expect(page.locator("#gruenPlan")).to_have_value("")
    page.locator("#gruenPlan").fill("Gastprobe")
    page.once("dialog",lambda dialog:dialog.accept())
    page.locator("#guestToggle").click()
    expect(page.locator("#gruenBilanz")).to_contain_text("B wirkt sonniger")
    page.goto(base+"#beobachten")
    expect(page.locator("#bogenNotiz")).to_have_value("Begründet den Gelbanteil am zweiten Blatt.")

    page.goto(base+"#unterricht")
    page.get_by_role("link",name="Zwei Grünrezepte an der Tafel").click()
    page.get_by_label("Stimmen für A").fill("12")
    page.get_by_label("Stimmen für B").fill("4")
    page.locator("#aufdecken").press("Enter")
    expect(page.locator("#tafelErgebnis")).to_contain_text("Rezept B: 4 Stimmen")

def check_werkstatt(page,base):
    page.goto(base+"#start")
    page.get_by_role("link",name="Farbwerkstatt entdecken").click()
    station=page.get_by_label("Station wählen")
    page.get_by_role("button",name="Bildstelle 1: Himmel").click()
    page.get_by_role("button",name="Bildstelle 4: Blätter").click()
    page.get_by_label("Mein Blick fällt zuerst").fill("Die Blätter leuchten vor dem dunklen Wald.")
    station.select_option("1")
    page.get_by_role("slider").press("End")
    expect(page.locator("#vergleichInfo")).to_contain_text("dasselbe Orange")
    station.select_option("2")
    for k in [0,4,8,2,6,10,1,3,5,7,9,11]:
        page.get_by_label("Farbstein", exact=True).select_option(str(k))
        page.get_by_role("button",name=str(k or 12)+" Uhr",exact=True).click()
    expect(page.locator("#legeMeldung")).to_contain_text("Alle zwölf")
    station.select_option("3")
    page.locator("textarea").first.fill("Mit Weiß wird mein Orange heller.")
    station.select_option("4")
    page.get_by_label("Himmel",exact=True).first.select_option("4")
    expect(page.locator("figure svg rect").first).to_have_attribute("fill","#547896")
    station.select_option("5")
    for name in ["Gelb","Rot","Blau","Orange"]: page.get_by_role("button",name=name,exact=True).click()
    expect(page.get_by_role("button",name="Orange",exact=True)).to_have_attribute("aria-pressed","false")
    station.select_option("6")
    page.locator("textarea").first.fill("Der Strich ist gut sichtbar.")
    station.select_option("7")
    page.get_by_label("3. Nachfragen").fill("Wolltest du den Blick auf den Weg lenken?")
    station.select_option("8")
    expect(page.get_by_role("link",name="Mischblatt als PDF öffnen")).to_have_attribute("href","mischblatt.pdf")
    station.select_option("0")
    expect(page.get_by_label("Mein Blick fällt zuerst")).to_have_value("Die Blätter leuchten vor dem dunklen Wald.")
    for i in range(9):
        station.select_option(str(i))
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), i

def check_tablet_export(browser, base):
    from tempfile import TemporaryDirectory
    context=browser.new_context(viewport={"width":820,"height":1180},has_touch=True,is_mobile=True)
    try:
        page=context.new_page()
        page.goto(base+"#lernpass")
        page.locator("#passTitle").fill("Blätter im Licht")
        page.locator("#passDate").fill("2026-11-24")
        with page.expect_download() as export:
            page.locator("#copyPass").tap()
        with TemporaryDirectory() as folder:
            path=Path(folder)/export.value.suggested_filename
            export.value.save_as(path)
            assert path.name=="2026-11-24_Blätter-im-Licht.txt"
            page.goto(path.resolve().as_uri())
            expect(page.locator("body")).to_contain_text("Blätter im Licht")
            expect(page.locator("body")).to_contain_text("2026-11-24")
    finally:
        context.close()

def check_learning_regressions(page, base):
    page.goto(base+"#lernweg")
    page.locator("#advanceGuide").click()
    page.reload()
    expect(page.get_by_role("heading",name="Orange mischen",exact=True)).to_be_visible()
    page.evaluate("""()=>localStorage.setItem('farbatelier.practiceV2',JSON.stringify({
        round:0,index:0,done:[false,true,false],errors:[0,0,0],values:[null,50,{}]
    }))""")
    page.reload()
    page.goto(base+"#praxis")
    expect(page.locator("#stage")).to_contain_text("1 von 3 Aufgaben gelöst")
    page.locator("#pResume").click()
    page.locator('[name="pickPractice"][value="0"]').check()
    for _ in range(2):
        page.locator("#verify").click()
    assert page.evaluate("JSON.parse(localStorage.getItem('farbatelier.practiceV2')).errors[0]") == 1
    page.goto(base+"#komplementaerfarben")
    for n in (0,10,25):
        page.locator(f'[data-preset="{n}"]').click()
        page.locator("#keep").click()
    page.locator("#sampleStudio > summary").click()
    left,right=page.locator(".compare-pair select").all()
    right.select_option("2")
    left.select_option("1")
    left.select_option("2")
    expect(right).to_have_value("1")
    page.get_by_role("button",name="Rezepte einblenden").click()
    page.locator('[data-sample-note="2"]').fill("Gedämpft")
    expect(page.locator(".compare-pair figcaption").first).to_contain_text("Gedämpft")

    page.goto(base+"#kreisstudio")
    page.get_by_role("button",name="Gegenfarben verbinden").click()
    page.reload()
    expect(page.locator("#tafelStart")).to_be_visible()
    field=page.locator("[data-segment='0']")
    field.press("Enter")
    field.press("Enter")
    expect(page.locator(".tafel-status")).to_contain_text("Startfarbe")
    field.press("ArrowRight")
    expect(page.locator("[data-segment='1']")).to_be_focused()
    page.goto(base+"#unterricht?teil=einstieg")
    page.locator("#uw-group").select_option(label="Sekundärfarbe")
    page.reload()
    expect(page.locator("#uw-group")).to_have_value("Sekundärfarbe")
    page.goto(base+"#unterricht?teil=abschluss")
    page.get_by_role("checkbox",name="Frage 1 mündlich beantwortet").check()
    page.reload()
    expect(page.get_by_role("checkbox",name="Frage 1 mündlich beantwortet")).to_be_checked()
    page.goto(base+"#familie")
    # Hit the painted centre of field 3 in the rendered SVG coordinate system.
    family_wheel=page.locator("#familySearchWheel svg")
    position=family_wheel.evaluate("""svg=>{
      const c=svg.querySelector('[data-family-field="2"] circle'),p=svg.createSVGPoint();
      p.x=c.cx.baseVal.value;p.y=c.cy.baseVal.value;
      const screen=p.matrixTransform(c.getScreenCTM()),box=svg.getBoundingClientRect();
      return {x:screen.x-box.left,y:screen.y-box.top};
    }""")
    family_wheel.click(position=position)
    expect(page.locator("#familyPick")).to_have_value("2")
    page.get_by_role("button",name="Zum nächsten Schritt").click()
    page.get_by_role("button",name="Zum nächsten Schritt").click()
    expect(page.locator("#familyAction")).to_contain_text("reines Orange")



def check_interactive_sheet(page, base, engine):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    for nr in (3,6,8):
        page.goto(base+"#farbwerkstatt?thema="+str(nr))
        trigger=page.locator('#werkInhalt a[href="mischblatt.pdf"]')
        trigger.click()
        page.locator("#mixsheetEdit").click()
        editor=page.locator("#mixsheetEditor")
        expect(editor).to_be_visible()
        page.locator("#sheetName").fill("Testkind")
        page.locator("#sheetObservation").fill("Meine zweite Probe wirkt heller.")
        editor.get_by_label("Mischverhältnis Feld 1",exact=True).press("End")
        editor.locator('[data-sheet-fill="0"]').click()
        if nr==3:
            expect(editor.locator(".mixsheet-cell").first).to_have_css("background-color","rgb(255, 255, 255)")
        page.locator(".mixsheet-dialog .dialog-closebar button").click()
        page.reload()
        trigger.click()
        page.locator("#mixsheetEdit").click()
        expect(page.locator("#sheetName")).to_have_value("Testkind")
        expect(page.locator("#sheetObservation")).to_have_value("Meine zweite Probe wirkt heller.")
        expect(editor.locator('[data-sheet-clear="0"]')).to_be_enabled()
        page.evaluate("window.print=()=>{}")
        page.locator("#mixsheetFilledPrint").click()
        expect(page.locator(".mixsheet-print")).to_contain_text("Testkind")
        expect(page.locator(".mixsheet-print")).to_contain_text("Meine zweite Probe wirkt heller.")
        expect(page.locator(".mixsheet-print .sheet-printed-recipe").first).to_contain_text("100 %")
        if engine=="chromium":
            doc=page.pdf(format="A4",margin={"top":"12mm","bottom":"12mm"},print_background=True)
            assert len(re.findall(rb"/Type\s*/Page\b",doc))==1
        page.evaluate("window.dispatchEvent(new Event('afterprint'))")
        expect(page.locator(".mixsheet-print")).to_have_count(0)
    assert not errors,errors

def check_workshop_preview(page, base, engine):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    pdf=page.request.get(base+"mischblatt.pdf")
    assert pdf.ok and pdf.body().startswith(b"%PDF")
    for nr in (3,6,8):
        page.goto(base+"#farbwerkstatt?thema="+str(nr))
        page.locator('#werkInhalt a[href="mischblatt.pdf"]').click()
        dialog=page.locator(".mixsheet-dialog")
        expect(dialog).to_be_visible()
        expect(dialog.locator(".mixsheet-cell")).to_have_count(6 if nr==3 else 2)
        expect(dialog.locator('a[download]')).to_have_attribute("href","mischblatt.pdf")
        dialog.locator(".dialog-closebar button").click()
        expect(dialog).to_have_count(0)
        expect(page.locator("#werkWahl")).to_have_value(str(nr))
        page.locator('#werkInhalt a[href="mischblatt.pdf"]').click()
        page.evaluate("window.print=()=>{}")
        page.locator("#mixsheetPrint").click()
        expect(page.locator(".mixsheet-print .mixsheet-cell")).to_have_count(6 if nr==3 else 2)
        if engine=="chromium":
            doc=page.pdf(format="A4",margin={"top":"12mm","bottom":"12mm"})
            assert len(re.findall(rb"/Type\s*/Page\b",doc))==1
        page.evaluate("window.dispatchEvent(new Event('afterprint'))")
        expect(page.locator(".mixsheet-print")).to_have_count(0)
    page.goto(base+"#farbwerkstatt?thema=2")
    page.get_by_text("Frei legen und zwei Felder tauschen",exact=True).click()
    page.get_by_role("button",name="Freien Kreis leeren").click()
    expect(page.locator(".freier-kreis button")).to_have_count(12)
    page.goto(base+"#farbkreis")
    page.locator("#zoomWheel").click()
    page.locator(".zoom-wheel .dialog-closebar button").click()
    expect(page.locator(".zoom-wheel")).to_have_count(0)
    assert not errors,errors

def check_feedback_round(page, base):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base+"#mischlabor")
    page.locator("#pair").select_option("0")
    page.locator('[data-mix-target="25"]').click()
    expect(page.locator("#ratio")).to_have_value("25")
    expect(page.locator("#mixExplanation")).to_contain_text("Mehr Gelb")
    page.locator('[data-mix-target="75"]').click()
    expect(page.locator("#mixExplanation")).to_contain_text("Mehr Rot")
    page.locator("#mixToPaint").click()
    page.locator("#studioCanvas").focus()
    page.keyboard.press("Space")
    page.locator("#qualityPictureTitle").fill("Wieder öffnen")
    page.locator("#qualityGallerySave").click()
    page.goto(base+"#portfolio")
    page.on("dialog",lambda dlg:dlg.accept())
    page.get_by_role("button",name="Weiterbearbeiten").click()
    expect(page.locator("#qualityPictureTitle")).to_have_value("Wieder öffnen")
    assert page.evaluate("JSON.parse(read('studioDrawingV1')).length") == 1
    page.goto(base+"#lernstudio")
    with page.expect_download() as download:
        page.locator("#qualityReportExport").click()
    report=download.value.path().read_bytes()
    page.goto(base+"#klassenauswertung")
    page.locator("#qualityClassFiles").set_input_files({"name":"report.json","mimeType":"application/json","buffer":report})
    expect(page.locator("#qualityClassResults")).to_contain_text("1 unterschiedliche Lernberichte")
    page.goto(base+"farbduell.html")
    for level in ("easy","normal","hard","all"):
        page.locator("#difficulty").select_option(level)
        page.locator("#topic").select_option("Gemischt")
        expect(page.locator("#start")).to_be_enabled()
    page.locator("#difficulty").select_option("hard")
    page.reload()
    expect(page.locator("#difficulty")).to_have_value("hard")
    assert not errors,errors

def check_offline(page, base):
    page.goto(base)
    page.locator(".offline-info summary").click()
    page.locator("#offlinePrepare").click()
    expect(page.locator("#offlineStatus")).to_contain_text("Offline-Inhalte gespeichert",timeout=60000)
    page.context.set_offline(True)
    try:
        page.reload()
        expect(page.locator("#startHub")).to_be_visible()
        page.goto(base+"#mischlabor")
        page.locator('[data-mix-target="25"]').click()
        expect(page.locator("#mixExplanation")).to_be_visible()
        page.goto(base+"farbduell.html")
        expect(page.locator("#difficulty")).to_be_visible()
    finally:
        page.context.set_offline(False)

def check_quality_paths(page, base):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base+"#start")
    expect(page.locator(".quality-group")).to_have_count(4)
    page.goto(base+"#lernweg")
    page.locator(".quality-example summary").click()
    page.locator(".quality-example").get_by_role("button",name="Weiter →").click()
    expect(page.locator(".quality-example")).to_contain_text("SCHRITT 2 VON 3")
    page.goto(base+"#lerntraining")
    expect(page.locator(".quality-example summary")).to_be_visible()
    page.goto(base+"#probekunst")
    expect(page.locator(".quality-example")).to_have_count(0)
    page.goto(base+"#mischlabor")
    page.locator('[data-preset="70"]').click()
    page.locator("#mixToPaint").click()
    expect(page.locator("#studioCanvas")).to_be_visible()
    expect(page.locator("#studioPaintColor")).to_have_value("14")
    page.locator("#studioCanvas").focus()
    page.keyboard.press("Space")
    page.locator("#qualityPictureTitle").fill("Meine Mischfarbe")
    page.locator("#qualityGallerySave").click()
    page.goto(base+"#portfolio")
    expect(page.locator(".portfolio-picture figcaption")).to_have_text("Meine Mischfarbe")
    with page.expect_download() as download:
        page.locator("#qualityPortfolioHtml").click()
    assert download.value.suggested_filename=="Mein-Farbportfolio.html"
    page.goto(base+"#lehrerplan")
    expect(page.locator("#qualityLesson option")).to_have_count(6)
    page.locator("#qualityLessonProject").click()
    expect(page.locator("#qualityProjectSolution")).to_be_hidden()
    page.locator("#qualityProjectReveal").click()
    expect(page.locator("#qualityProjectSolution")).to_be_visible()
    page.locator("#qualityProjectNext").click()
    expect(page.locator("#qualityProjectSolution")).to_be_hidden()
    page.locator(".quality-projection .dialog-closebar button").click()
    expect(page.locator(".quality-projection")).to_have_count(0)
    for n in range(15):
        page.goto(base+"#farbwerkstatt?thema="+str(n))
        expect(page.locator(".quality-goal")).to_be_visible()
    assert not errors, errors

def check_separate_runs(page, base):
    page.goto(base+"#lerntraining?thema=1")
    page.locator("#studioStart").click()
    question=page.locator("#studioQuestion").inner_text()
    page.goto(base+"#probekunst")
    page.locator("#studioStart").click()
    assert page.locator("#studioQuestion").inner_text()!=question
    page.goto(base+"#lerntraining?fortsetzen=1")
    expect(page.locator("#studioQuestion")).to_have_text(question)
    page.goto(base+"#lernstudio")
    expect(page.get_by_role("link",name="Klassenarbeit fortsetzen")).to_be_visible()
    assert page.evaluate("studioExamBank.length === 24 && studioExamBank.every(q=>!studioBank.some(x=>x[2]===q[2]))")

def check_answer_design(page, base):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base+"#lerntraining?thema=1")
    page.locator("#studioStart").click()
    choice=page.locator('[data-studio-answer="0"]')
    expect(choice).to_have_css("border-top-width","2px")
    page.locator("#studioHint").click()
    expect(page.locator("#studioFeedback")).to_have_attribute("data-feedback","hint")
    choice.click()
    expect(page.locator("#studioFeedback")).to_have_attribute("data-feedback","wrong")
    expect(page.locator('[data-studio-answer="1"]')).to_have_attribute("data-answer-state","correct")
    expect(choice).to_have_attribute("data-answer-state","wrong")
    page.locator("#theme").click()
    expect(choice).to_have_css("background-color","rgb(70, 43, 44)")
    page.locator("#theme").click()
    page.goto(base+"#probekunst")
    page.locator("#studioStart").click()
    page.locator('[data-studio-answer="0"]').click()
    expect(page.locator("#studioFeedback")).to_have_attribute("data-feedback","selected")
    expect(page.locator('[data-answer-state="correct"]')).to_have_count(0)
    page.goto(base+"#farbdetektiv")
    page.locator('[data-fd-answer="0"]').click()
    expect(page.locator("#fdFeedback")).to_have_attribute("data-feedback","wrong")
    page.locator('[data-fd-answer="1"]').click()
    expect(page.locator("#fdFeedback")).to_have_attribute("data-feedback","correct")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert not errors,errors

def check_new_studio(page, base):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base+"#lernstudio")
    expect(page.locator("#studioGoals .studio-goal")).to_have_count(4)
    page.goto(base+"#lerntraining?thema=1")
    page.locator("#studioStart").click()
    page.locator("#studioHint").click()
    page.locator('[data-studio-answer="0"]').click()
    expect(page.locator("#studioNext")).to_be_visible()
    page.locator("#studioNext").click()
    page.goto(base+"#lernstudio")
    page.get_by_role("link",name="Letztes Training fortsetzen").click()
    expect(page.locator("#studioQuestion")).to_be_visible()
    page.goto(base+"#lerntraining?fehler=1")
    expect(page.locator("#studioQuestion")).to_be_visible()
    page.goto(base+"#probekunst")
    page.locator("#studioVariant").select_option("2")
    page.locator("#studioStart").click()
    for _ in range(8):
        page.locator('[data-studio-answer="0"]').click()
        expect(page.locator("#studioFeedback")).to_contain_text("Antwort gespeichert")
        page.locator("#studioNext").click()
    page.locator("#studioOpen0").fill("Meine Erklärung")
    page.locator("#studioOpen1").fill("Mein Gestaltungsvorschlag")
    page.locator("#studioFinishExam").click()
    expect(page.get_by_role("heading",name="Probeklassenarbeiten abgeschlossen")).to_be_visible()
    expect(page.get_by_role("heading",name="Offene Aufgaben · Erwartungshorizont")).to_be_visible()
    page.goto(base+"#farbexperimente")
    page.locator("#studioMixPlay").click()
    for _ in range(6):
        page.locator("#studioOppStep").click()
    expect(page.locator("#studioOppStatus")).to_contain_text("Blau ist die Gegenfarbe von Orange")
    page.locator("#studioScene").select_option("1")
    expect(page.locator("#studioScenes")).to_contain_text("Getrübt")
    page.goto(base+"#kreistraining")
    page.locator("#studioCirclePick").select_option(label="3")
    expect(page.locator("#studioCirclePick")).to_have_value("2")
    page.locator("#studioCircleCheck").click()
    expect(page.locator("#studioCircleFeedback")).to_contain_text("Richtig!")
    page.goto(base+"#malstudio")
    canvas=page.locator("#studioCanvas")
    canvas.focus()
    page.keyboard.press("Space")
    assert page.evaluate("JSON.parse(read('studioDrawingV1')).length") == 1
    page.locator("#studioUndo").click()
    assert page.evaluate("JSON.parse(read('studioDrawingV1')).length") == 0
    page.locator("#studioRedo").click()
    page.reload()
    assert page.evaluate("JSON.parse(read('studioDrawingV1')).length") == 1
    with page.expect_download() as download:
        page.locator("#studioPng").click()
    assert download.value.suggested_filename == "Mein-Farbatelier.png"
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert not errors, errors

def check_ratio_visual(page, base):
    page.goto(base+"#mischlabor")
    for mode in ("#mischlabor", "#komplementaerfarben"):
        page.goto(base+mode)
        for n in (70,30,50,0,100):
            page.locator('[data-preset="%s"]' % n).click()
            expect(page.locator("#ratio")).to_have_value(str(n))
            expect(page.locator("#ratioLeftText")).to_contain_text(str(100-n)+" %")
            expect(page.locator("#ratioRightText")).to_contain_text(str(n)+" %")
            expect(page.locator("#ratioLeft")).to_have_attribute("style",re.compile(r"width: "+str(100-n)+r"%"))
            page.wait_for_function("""n=>{const a=document.querySelector('#ratioLeft').getBoundingClientRect().width,b=document.querySelector('#ratioRight').getBoundingClientRect().width;return Math.abs(b/(a+b)*100-n)<1}""",arg=n)
        page.locator('[data-preset="70"]').click()
        expect(page.locator(".ratio-dots i")).to_have_count(10)
        page.locator("#ratioCompare").click()
        expect(page.locator("#ratioComparison")).to_be_visible()
        expect(page.locator("#ratio")).to_have_value("70")
        page.locator("#mixView").click()
        expect(page.locator("#sample")).to_have_attribute("style",re.compile("30%"))
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")

def check_student_feedback(page, base):
    page.goto(base+"#start")
    expect(page.locator("#startTitle")).to_have_text("Lern-App Kunst · Klasse 5")
    page.goto(base+"#farbkreis")
    page.locator('a[href="kreis-im-kreis.svg"]').click()
    expect(page.locator(".image-zoom")).to_be_visible()
    page.locator(".image-zoom button").click()
    expect(page.locator(".image-zoom")).to_have_count(0)
    expect(page.locator(".wheel")).to_be_visible()
    expect(page.locator(".color-example")).to_have_count(2)
    page.goto(base+"#mischlabor")
    page.locator('[data-preset="25"]').click()
    expect(page.locator("#ratio")).to_have_value("25")
    expect(page.locator("#ratioText")).to_contain_text("75 %")
    page.goto(base+"#gruenversuch")
    expect(page.locator("#gruenStart")).to_be_enabled()
    page.locator("#gruenStart").click()
    expect(page.locator("#gruenLabor")).to_be_visible()
    page.goto(base+"#farbwerkstatt?thema=3")
    expect(page.locator("#aufhellMenge")).to_be_visible()
    page.locator("#aufhellMenge").press("End")
    expect(page.locator("#weissProbe")).to_have_css("background-color","rgb(255, 255, 255)")
    page.goto(base+"#farbwerkstatt?thema=5")
    page.get_by_role("button",name="Meine Palette prüfen").click()
    expect(page.get_by_text("Wähle für diese Aufgabe drei verschiedene Farben.")).to_be_visible()
    page.goto(base+"#farbwerkstatt?thema=11")
    expect(page.get_by_text("Beispiel-Zielfarbe · warmer Kürbisschatten")).to_be_visible()
    page.goto(base+"#atelier")
    panel=page.locator("#malauftrag-2")
    panel.locator("summary").first.click()
    panel.get_by_text("Beobachtung vergleichen",exact=True).click()
    panel.get_by_role("link",name="Digital ausprobieren").click()
    expect(page.locator("#digitalHimmel")).to_be_visible()
    page.go_back()
    expect(panel).to_have_attribute("open","")
    expect(panel.locator("details")).to_have_attribute("open","")

def check_digital_painting(page, base):
    errors=[]
    page.on("pageerror", lambda e: errors.append(str(e)))
    for i, target in enumerate(["komplementaerfarben","komplementaerfarben","bildaufgabe","mischlabor"]):
        page.goto(base+"#atelier?malauftrag="+str(i))
        panel=page.locator("#malauftrag-"+str(i))
        expect(panel).to_have_attribute("open","")
        panel.get_by_role("link",name="Digital ausprobieren").click()
        expect(page).to_have_url(re.compile(r"#"+target+r"\?"))
        if i==2:
            expect(page.locator("#digitalHimmel")).to_be_focused()
            page.locator("#sky0").select_option("4")
            expect(page.locator("#skyFill0")).to_have_attribute("fill","#e43950")
        else:
            expect(page.locator("#ratio")).to_be_visible()
            if i==3:
                page.get_by_role("link",name="Weiter: Blau zu Orange mischen").click()
                expect(page.locator("#ratio")).to_be_visible()
                expect(page).to_have_url(re.compile(r"#komplementaerfarben\?"))
        page.get_by_role("link",name="Zurück zum Malauftrag").click()
        expect(panel).to_have_attribute("open","")
    assert not errors, errors

def check_bottom_navigation(page, base):
    page.goto(base+"#farbkreis")
    footer=page.locator("#learningFooter")
    expect(footer.get_by_role("link",name="Weiter: Farbgruppen")).to_be_visible()
    page.locator("#toggleNames").click()
    expect(footer).to_have_count(1)
    footer.get_by_role("link",name="Weiter: Farbgruppen").click()
    expect(page.get_by_role("heading",name="Die drei Farbgruppen nach Itten",exact=True)).to_be_visible()
    page.locator("#learningFooter a").first.click()
    expect(page.locator(".wheel")).to_be_visible()
    page.goto(base+"#lernweg")
    page.locator("#launchGuide").click()
    expect(page.locator("#continueGuideBottom")).to_be_visible()
    expect(page.locator("#continueGuide")).to_be_visible()
    page.locator("#continueGuideBottom").click()
    expect(page.get_by_role("heading",name="Orange mischen",exact=True)).to_be_visible()
    page.locator("#launchGuide").click()
    page.locator("#pair").select_option("1")
    expect(page.locator("#continueGuideBottom")).to_have_count(1)
    page.locator("#learningFooter [data-guide-back]").click()
    expect(page.get_by_role("heading",name="Orange mischen",exact=True)).to_be_visible()
    page.goto(base+"#farbwerkstatt?thema=1")
    page.get_by_label("Meine Vermutung").fill("Die Farbe bleibt gleich.")
    page.locator("#werkNavigation a").last.click()
    expect(page.locator("#werkWahl")).to_have_value("2")
    page.locator("#werkNavigation a").first.click()
    expect(page.get_by_label("Meine Vermutung")).to_have_value("Die Farbe bleibt gleich.")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")


def check_ring_names(page, base):
    page.goto(base + "#farbkreis")
    wheel = page.locator(".wheel")
    toggle = page.locator("#toggleNames")
    if toggle.get_attribute("aria-pressed") == "true":
        toggle.click()
    before = wheel.bounding_box()
    view = wheel.get_attribute("viewBox")
    toggle.click()
    expect(wheel.locator("[data-ring-label]")).to_have_count(12)
    assert wheel.get_attribute("viewBox") == view
    assert abs(wheel.bounding_box()["width"] - before["width"]) <= 1
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert wheel.evaluate("""svg=>Array.from(svg.querySelectorAll('[data-ring-label]')).every(g=>{
        const r=g.getBoundingClientRect(),s=svg.getBoundingClientRect();return r.left>=s.left-1&&r.right<=s.right+1&&r.top>=s.top-1&&r.bottom<=s.bottom+1
    })""")
    page.locator("#toggleLine").click()
    expect(wheel.locator("[data-ring-label]")).to_have_count(12)
    toggle.click()
    page.locator("#zoomWheel").click()
    zoom = page.locator(".zoom-wheel .wheel")
    expect(zoom.locator("[data-ring-label]")).to_have_count(12)
    assert zoom.get_attribute("viewBox") == view
    page.keyboard.press("Escape")
    page.goto(base + "#kreisstudio")
    board = page.locator(".tafel-kreis")
    page.get_by_role("button", name="3. Tertiärfarben ergänzen").click()
    before = board.bounding_box()
    view = board.get_attribute("viewBox")
    page.locator(".tafel-build-names").check()
    expect(board.locator("[data-ring-label]")).to_have_count(12)
    assert board.get_attribute("viewBox") == view
    assert abs(board.bounding_box()["width"] - before["width"]) <= 1
    page.get_by_role("button", name="Projizieren").click()
    page.get_by_role("button", name="Große Projektion öffnen").click()
    projection = page.locator(".tafel-projection .tafel-kreis")
    view = projection.get_attribute("viewBox")
    page.locator(".tafel-projection [data-names]").check()
    expect(projection.locator("[data-ring-label]")).to_have_count(12)
    assert projection.get_attribute("viewBox") == view
    page.keyboard.press("Escape")


def check(page, base):
    page.goto(base)
    expect(page.locator("#startHub")).to_be_visible()
    expect(page.locator(".start-cards a")).to_have_count(3)
    page.locator(".start-cards a[href='#farbkreis']").click()
    expect(page.locator("#pick")).to_be_visible()
    page.locator("#backHome").click()
    expect(page.locator("#startHub")).to_be_visible()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base + "#farbkreis")
    wheel = page.locator(".wheel")
    wheel.focus()
    page.keyboard.press("ArrowRight")
    expect(wheel).to_be_focused()
    page.locator("#areaMenu > summary").press("Enter")
    page.get_by_role("link",name="Komplementärfarben mischen",exact=True).press("Enter")
    page.locator("#pair").select_option("1")
    page.locator("#ratio").press("End")
    page.locator("#ratio").press("ArrowLeft")
    expect(page.locator("#ratio")).to_have_value("99")
    page.locator("#mixView").press("Enter")
    expect(page.locator("#mixView")).to_have_attribute("aria-pressed","true")
    page.locator("#keep").press("Enter")
    page.locator("[data-sample-note]").fill("Grün üben")
    page.locator("#areaMenu > summary").press("Enter")
    page.get_by_role("link",name="Lernpass",exact=True).press("Enter")
    page.locator("#passTitle").fill("Grüne Probe")
    page.locator("#passDate").fill("2026-11-20")
    page.locator("#reportFields input[type=checkbox]").first.check()
    page.locator("input[name=reference]").first.check()
    page.get_by_text("Partnerrätsel mit einer Farbprobe",exact=True).press("Enter")
    start=page.get_by_role("button",name="Rezept verdecken und Rätsel starten")
    start.press("Enter")
    expect(page.get_by_role("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    expect(start).to_be_focused()
    with page.expect_download() as download:
        page.locator("#copyPass").press("Enter")
    assert download.value.suggested_filename == "2026-11-20_Grüne-Probe.txt"
    with page.expect_download() as second:
        page.locator("#copyPass").click()
    assert second.value.suggested_filename == "2026-11-20_Grüne-Probe.txt"
    text=download.value.path().read_text(encoding="utf-8")
    for phrase in ["Mündlich besprochen","Referenzprobe","Grün üben","2026-11-20"]:
        assert phrase in text, phrase
    page.evaluate("window.print=()=>{}")
    page.locator("#printPass").press("Enter")
    content=page.locator(".print-sheet").text_content()
    assert content.count("Grün üben")==1 and "Referenzprobe" in content and "Mündlich besprochen" in content
    page.evaluate("window.dispatchEvent(new Event('afterprint'))")
    assert page.evaluate("names.length===12 && names.every((_,i)=>opposite(opposite(i))===i && opposite(i)===(i+6)%12 && comps.some(([a,b])=>(a===i&&b===opposite(i))||(b===i&&a===opposite(i))))")
    # Each possible interrupted write must leave the complete original accessible.
    for step in range(1,5):
        page.reload()
        page.get_by_text("Folgeversuch und frühere Versuche",exact=True).click()
        page.evaluate("""step=>{let count=0;const write=Storage.prototype.setItem;
          Storage.prototype.setItem=function(key,value){if(++count===step)throw Error('Speicher voll');return write.call(this,key,value)}}""",step)
        page.locator("#follow").click()
        page.reload()
        expect(page.locator("#passTitle")).to_have_value("Grüne Probe")
        expect(page.locator("#reportSamples")).to_contain_text("Grün üben")
    page.get_by_text("Folgeversuch und frühere Versuche",exact=True).click()
    page.locator("#follow").click()
    expect(page.locator("#passTitle")).to_have_value("")
    page.evaluate("""()=>{const b=JSON.parse(localStorage.getItem('farbatelier.recordBook'));
      b.archive.unshift(null);localStorage.setItem('farbatelier.recordBook',JSON.stringify(b))}""")
    page.reload()
    expect(page.locator("#archive")).to_contain_text("Grüne Probe")
    expect(page.locator("#archive")).to_contain_text("beschädigter")
    for route in ["familie","unterricht","kreisstudio","komplementaerfarben"]:
        page.goto(base+"#"+route)
        expect(page.locator("#stage h2").first).to_be_visible()
        overflow = page.evaluate("""() => Array.from(document.querySelectorAll('#stage *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>[e.tagName,e.id,e.className?.baseVal||e.className,Math.round(e.getBoundingClientRect().right)]).slice(0,10)""")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), (route,overflow)
    # A fresh keyboard-only walk, following the actual focus order.
    page.goto(base+"#farbkreis")
    tab_to(page,page.locator("#areaMenu > summary"))
    page.keyboard.press("Enter")
    tab_to(page, page.get_by_role("link",name="Mischlabor",exact=True))
    page.keyboard.press("Enter")
    tab_to(page,page.locator("#keep"))
    page.keyboard.press("Enter")
    tab_to(page,page.locator("#areaMenu > summary"))
    page.keyboard.press("Enter")
    tab_to(page,page.get_by_role("link",name="Lernpass",exact=True))
    page.keyboard.press("Enter")
    tab_to(page,page.locator("summary").filter(has_text="Partnerrätsel mit einer Farbprobe"))
    page.keyboard.press("Enter")
    # The current follow-up has no samples. Import one before trying the dialog.
    tab_to(page,page.locator("#importSample"))
    page.keyboard.press("Enter")
    tab_to(page,start)
    page.keyboard.press("Enter")
    expect(page.get_by_role("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    expect(start).to_be_focused()
    if sys.argv[1]=="chromium":
        page.goto(base+"#familie")
        page.get_by_text("Farbkreis und drei Rezepte auf einem Blatt",exact=True).click()
        page.evaluate("window.print=()=>{}")
        page.locator("#familyPrint").click()
        pdf=page.pdf(format="A4",margin={"top":"12mm","bottom":"12mm"})
        assert len(re.findall(rb"/Type\s*/Page\b",pdf))==1, "Merkblatt umfasst mehrere Seiten"
    assert not errors, errors

if __name__=="__main__":
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=folder))
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        browser=getattr(p,sys.argv[1]).launch()
        if "live" in sys.argv:
            live(browser.new_page(),"https://adrakir.github.io/Lernprogramme/farbatelier/")
            check_digital_painting(browser.new_page(),"https://adrakir.github.io/Lernprogramme/farbatelier/")
        else:
            for width,height in [(390,844),(820,1180),(1366,768)]:
                with browser.new_context(viewport={"width":width,"height":height}) as digital_context:
                    check_digital_painting(digital_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                    check_ratio_visual(digital_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
            print("Digitale Malaufträge: alle vier Wege auf drei Bildschirmgrößen geprüft.", flush=True)
            with browser.new_context(viewport={"width":390,"height":844}) as feedback_context:
                check_student_feedback(feedback_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                check_workshop_preview(feedback_context.new_page(),f"http://127.0.0.1:{server.server_port}/",sys.argv[1])
                check_interactive_sheet(feedback_context.new_page(),f"http://127.0.0.1:{server.server_port}/",sys.argv[1])
                check_new_studio(feedback_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                check_answer_design(feedback_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                check_separate_runs(feedback_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
            with browser.new_context(viewport={"width":390,"height":844}) as quality_context:
                check_quality_paths(quality_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
            with browser.new_context(viewport={"width":390,"height":844}) as feedback_round:
                check_feedback_round(feedback_round.new_page(),f"http://127.0.0.1:{server.server_port}/")
            with browser.new_context() as offline_context:
                check_offline(offline_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
            with browser.new_context() as wege:
                pruefe_lernwege(wege.new_page(),f"http://127.0.0.1:{server.server_port}/")
            for width in (390,1366):
                with browser.new_context(viewport={"width":width,"height":844}) as stationen:
                    pruefe_stationen(stationen.new_page(),f"http://127.0.0.1:{server.server_port}/")
            regression_context=browser.new_context()
            check_learning_regressions(regression_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
            check_green(regression_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
            regression_context.close()
            check_werkstatt(browser.new_page(viewport={"width":390,"height":844}),f"http://127.0.0.1:{server.server_port}/")
            check_tablet_export(browser,f"http://127.0.0.1:{server.server_port}/")
            for width,height in [(390,844),(820,1180),(1366,768)]:
                context=browser.new_context(viewport={"width":width,"height":height})
                with browser.new_context(viewport={"width":width,"height":height}) as nav_context:
                    check_bottom_navigation(nav_context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                check_ring_names(context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                check(context.new_page(),f"http://127.0.0.1:{server.server_port}/")
                context.close()
        browser.close()
    server.shutdown()
