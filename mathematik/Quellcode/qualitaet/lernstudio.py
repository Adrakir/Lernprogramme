"""Integration, visual stability and restore checks against the single-file build."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
url=Path('../MatheKompass.html').resolve().as_uri()+'#lernstudio'
engine=os.getenv('MATHE_BROWSER','chromium')
with sync_playwright() as pw:
    browser=getattr(pw,engine).launch()
    for profile in (['iPhone 13','iPad (gen 7)'] if engine=='webkit' else ['desktop','phone']):
        opts=dict(pw.devices[profile]) if profile in pw.devices else dict(viewport=dict(width=360 if profile=='phone' else 1366,height=850))
        opts.pop('default_browser_type',None)
        page=browser.new_page(**opts,reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(url)
        studio=page.locator('.lw-studio')
        button=lambda name:studio.get_by_role('button',name=name,exact=True)
        expect(button('Beispiel')).to_have_count(9)
        def width_check():
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),profile
            assert studio.evaluate('s=>Array.from(s.querySelectorAll("button,input,select")).filter(n=>n.offsetWidth&&!n.closest(".sr-only")&&n.type!=="file").every(n=>n.getBoundingClientRect().right<=innerWidth+1)')
        width_check()
        elapsed=page.evaluate('performance.now()')
        print(engine,profile,'Start bis Landkarte in ms',round(elapsed))
        assert elapsed<15000
        # Use a clean, unscored session for every mobile layout. Never submit an answer.
        if profile in ('phone','iPhone 13'):
            normal=page.viewport_size
            assert normal
            for width in sorted({320,normal['width'],390,430}):
                page.set_viewport_size(dict(width=width,height=normal['height']))
                width_check()
                # Catch wrapped, squashed and locally clipped controls even when
                # the body itself does not have a horizontal scrollbar.
                def check_mobile():
                    width_check()
                    issues=studio.evaluate("""root=>{
                        const issues=[]
                        for(const el of root.querySelectorAll('button,input,summary,select,.lw-task,.lw-expression,.lw-result,.lw-steps span,.lw-topic,.lw-film,svg')){
                            const r=el.getBoundingClientRect()
                            if(!r.width||!r.height)continue
                            if(r.x < -1 || r.right>innerWidth+1 || (el.clientWidth && el.scrollWidth>el.clientWidth+2 && !el.matches('select,input,svg')))
                                issues.push(['width',el.outerHTML.slice(0,98),r.width,el.scrollWidth])
                            if(el.matches('button,select,summary,input:not([type=checkbox])') && (r.width<43.9||r.height<43.9))
                                issues.push(['touch',el.textContent,r.width,r.height])
                            if(el.matches('input:not([type=checkbox]),select')&&parseFloat(getComputedStyle(el).fontSize)<16)
                                issues.push(['zoom',el.outerHTML.slice(0,98)])
                            if(el.matches('.lw-expression')&&el.clientHeight-parseFloat(getComputedStyle(el).paddingTop)-parseFloat(getComputedStyle(el).paddingBottom)>parseFloat(getComputedStyle(el).lineHeight)+2)
                                issues.push(['broken expression',el.textContent])
                            if(el.matches('.lw-film svg')){
                                const box=el.viewBox.baseVal
                                if(Math.abs(r.height-r.width*box.height/box.width)>2)
                                    issues.push(['aspect ratio',r.width,r.height])
                            }
                        }
                        for(const row of root.querySelectorAll('.lw-choices,.lw-steps,.lw-playback')){
                            const boxes=[...row.children].map(c=>c.getBoundingClientRect()).filter(r=>r.width)
                            if(boxes.length>=2&&Math.abs(boxes[0].y-boxes[1].y)>1)
                                issues.push(['misaligned',row.className])
                        }
                        return issues
                    }""")
                    assert not issues,(engine,width,issues)
                check_mobile()
                for g in range(9):
                    button('Beispiel').nth(g).evaluate('btn=>btn.click()')
                    expect(studio.locator('.lw-practice .lw-film')).to_be_visible()
                    check_mobile()
                    button('Jetzt selbst rechnen').evaluate('btn=>btn.click()')
                    expect(studio.locator('.lw-practice form')).to_be_visible()
                    check_mobile()
                    if width==320:
                        for label in ('Tipp','Erster Schritt','Lösungsweg'):
                            button(label).evaluate('btn=>btn.click()')
                        expect(studio.locator('.lw-practice form + p')).to_be_visible()
                        check_mobile()
                    button('Landkarte').evaluate('btn=>btn.click()')
                    expect(button('Beispiel')).to_have_count(9)
                print(engine,width,'px: all 9 topics, examples and exercises passed')
            page.set_viewport_size(normal)
        button('Beispiel').nth(4).click()
        film=studio.locator('.lw-film')
        expect(film.get_by_role('img')).to_have_accessible_name('Linker Ast ergibt 10')
        width_check()
        before=film.screenshot(animations='disabled')
        button('Schritt weiter').click()
        assert before!=film.screenshot(animations='disabled')
        button('Zurück').click()
        # Clear hover/focus by focusing the same element before comparing the SVG.
        tree=film.locator('svg')
        original=tree.screenshot()
        button('Schritt weiter').click()
        assert tree.screenshot()!=original
        button('Zurück').click()
        assert tree.screenshot()==original
        page.locator('#mk-theme-toggle').click()
        assert tree.screenshot()!=original
        page.locator('#mk-theme-toggle').click()
        button('Jetzt selbst rechnen').click()
        field=studio.locator('form input').first
        field.fill('12')
        field.press('Enter')
        expect(studio.get_by_role('status').first).to_contain_text('Astwert')
        expect(button('Antwort prüfen')).to_be_disabled()
        field.fill('60')
        button('Antwort prüfen').click()
        button('Fehlerheft').click()
        expect(studio).to_contain_text('inzwischen gelöst')
        button('Familie').click()
        with page.expect_download() as save:
            button('Gesamten Lernstand sichern').click()
        fresh=browser.new_page(**opts)
        fresh.goto(url)
        fresh.get_by_role('button',name='Familie',exact=True).last.click()
        fresh.locator('.lw-studio input[type=file]').set_input_files({'name':'test.json','mimeType':'application/json','buffer':save.value.path().read_bytes()})
        with fresh.expect_navigation():
            fresh.get_by_role('button',name='Ja, Sicherung laden').click()
        fresh.goto(url)
        fresh.locator('.lw-studio').get_by_role('button',name='Fehlerheft').click()
        expect(fresh.locator('.lw-studio')).to_contain_text('inzwischen gelöst')
        fresh.close()
        button('Unterricht').click()
        width_check()
        if engine=='chromium':
            studio.get_by_label('Lösungsseite').check()
            key=studio.locator('.lw-key')
            expect(key).to_contain_text('Antwort')
            assert '60 · 60' not in key.inner_text()
            assert page.pdf(format='A4').startswith(b'%PDF')
        # Bergaufgaben über das Lernstudio öffnen, danach direkter Wiedereinstieg.
        button('Landkarte').click()
        studio.get_by_role('link',name='Textaufgaben · Berge').click()
        berg=page.locator('.berg')
        action=lambda name:berg.get_by_role('button',name=name,exact=True)
        expect(berg.locator('tbody tr')).to_have_count(6)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),profile
        berg.locator('tbody button').nth(0).click()
        berg.locator('tbody button').nth(4).click()
        expect(berg.get_by_role('img')).to_have_accessible_name('Brocken 1.141 m, Wurmberg 971 m. Unterschied ? m. Gemeinsame Höhenskala.')
        action('Beispiel weiter').click()
        expect(berg.locator('.berg-example')).to_contain_text('Schritt 2 von 3')
        field=berg.get_by_label('Höhenunterschied in Metern')
        field.fill('2112')
        action('Prüfen').click()
        expect(berg.locator('#berg-feedback')).to_contain_text('kleinere')
        field.fill('170')
        action('Prüfen').click()
        expect(berg.locator('#berg-feedback')).to_contain_text('Richtig!')
        action('Höherer Gipfel').click()
        expect(berg.locator('tbody tr').nth(1)).to_contain_text('? m')
        expect(berg).not_to_contain_text('1.493 m')
        for n in range(1,4):
            action(f'Tipp {n} von 3').click()
        expect(berg.locator('.berg-hints')).to_contain_text('1.141 m + 352 m')
        berg.get_by_label('Gesuchte Gipfelhöhe in Metern').fill('1.493 m')
        action('Prüfen').click()
        expect(berg.locator('.berg-solution')).to_contain_text('1.493 m')
        page.reload()
        expect(action('2 / 18 gelöst')).to_be_visible()
        action('Niedrigerer Gipfel').click()
        page.locator('#mk-theme-toggle').click()
        expect(berg.locator('tbody tr').nth(2)).to_contain_text('? m')
        for n in range(1,4):
            action(f'Tipp {n} von 3').click()
        action('Lösung zeigen').click()
        expect(berg.locator('.berg-solution')).to_contain_text('950 m')
        expect(action('2 / 18 gelöst')).to_be_visible()
        action('Selbst versuchen').click()
        expect(berg.locator('tbody tr').nth(2)).to_contain_text('? m')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),profile
        page.locator('#mk-theme-toggle').click()
        action('2 / 18 gelöst').click()
        expect(berg).to_contain_text('16 noch offen')
        print(engine,profile,'Bergaufgaben bestanden')
        # Größen im Alltag, mit allen vier Darstellungen und dem Lernstand.
        berg.get_by_role('link',name='Textaufgaben · Alltag').click()
        day=page.locator('section.day')
        press=lambda label: day.get_by_role('button',name=label,exact=True).click()
        def day_width():
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),profile
            assert day.evaluate('s=>Array.from(s.querySelectorAll("button,input,svg")).every(n=>!n.getClientRects().length || n.getBoundingClientRect().right<=innerWidth+1)')
        def answer(value):
            field=day.locator('#day-input')
            expect(field).to_be_editable()
            field.fill(value)
            expect(field).to_have_value(value)
            press('Prüfen')
            expect(day.locator('#day-message')).to_contain_text('Richtig!')
        expect(day).to_contain_text('Zum See')
        day_width()
        day.locator('.day-givens button').nth(1).click()
        expect(day.locator('.day-picture')).to_have_accessible_name('Zum See · 320 m · 320 m')
        press('Schritt weiter')
        expect(day.locator('.day-demo')).to_contain_text('zweiten Abschnitt')
        answer('770')
        day.locator('.day-topics button').nth(1).click()
        press('Aufgabe 7')
        expect(day).to_contain_text('Nachtzug')
        answer('45')
        press('Nächste Aufgabe')
        answer('00:15')
        day_width()
        day.locator('.day-topics button').nth(2).click()
        press('Aufgabe 9')
        day.locator('#day-input').fill('1400')
        press('Prüfen')
        expect(day.locator('#day-message')).to_contain_text('Zwischenergebnis')
        for n in range(1,4):
            press(f'Tipp {n} von 3')
        press('Lösung zeigen')
        expect(day.locator('.day-solution')).to_contain_text('600 g')
        expect(day).to_contain_text('3 / 48 gelöst')
        press('Selbst versuchen')
        answer('600 g')
        day.locator('.day-topics button').nth(3).click()
        page.locator('#mk-theme-toggle').click()
        day_width()
        answer('3,15')
        page.reload()
        expect(day).to_contain_text('Am Kiosk')
        press('5 / 48 gelöst')
        expect(day).to_contain_text('4 selbstständig · 1 mit Hilfe · 43 noch offen')
        day_width()
        print(engine,profile,'Alltagsaufgaben bestanden')
        assert not errors,errors
        page.close()
        # Separate Lernbiografie ohne die Hilfen aus dem Layouttest.
        page=browser.new_page(**opts,reduced_motion='reduce')
        page.on('pageerror',lambda e: errors.append(str(e)))
        studio=page.locator('.lw-studio')
        # Einstiegscheck, direkte Station, Hilfestatus über Seitenwechsel und Entwürfe.
        def visit(fragment):
            page.goto(url.split('#')[0]+'#'+fragment)
        visit('ka2')
        expect(page.locator('.path .lw-grid article')).to_have_count(16)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        page.locator('.path header a').click()
        expect(page.locator('.path form')).to_be_visible()
        page.locator('.path form input').fill('24')
        page.locator('.path form input').press('Enter')
        expect(page.locator('.path')).to_contain_text('Aufgabe 2 von 12')
        page.reload()
        expect(page.locator('.path')).to_contain_text('Aufgabe 2 von 12')
        visit('einheit-0')
        button('Jetzt selbst rechnen').click()
        button('Tipp').click()
        page.reload()
        button('Jetzt selbst rechnen').click()
        field=studio.locator('.lw-practice form input').first
        field.fill('6400 dm')
        button('Antwort prüfen').click()
        expect(studio.locator('#lw-feedback')).to_contain_text('mit Unterstützung')
        button('Nächste Übung').click()
        expect(studio.locator('.lw-task')).to_contain_text('12 km')
        visit('probe-ka2')
        mock=page.locator('.mock')
        exam=lambda name:mock.get_by_role('button',name=name,exact=True)
        exam('Prüfung starten').click()
        expect(mock.get_by_role('timer')).to_be_visible()
        expect(exam('Lösungsblatt drucken / PDF')).to_have_count(0)
        mock.locator('article textarea').fill('35 − 8 = 27')
        mock.locator('article input').fill('40')
        before=page.evaluate("JSON.parse(localStorage.getItem('mathe-kompass-ka2-probe-v1')).deadline")
        page.reload()
        expect(mock.locator('article input')).to_have_value('40')
        expect(mock.locator('article textarea')).to_have_value('35 − 8 = 27')
        assert page.evaluate("JSON.parse(localStorage.getItem('mathe-kompass-ka2-probe-v1')).deadline")==before
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        exam('Arbeit abgeben und auswerten').click()
        exam('Jetzt abgeben').click()
        expect(mock.get_by_role('status')).to_contain_text('1 von 27 Ergebnissen richtig')
        expect(mock.get_by_role('status')).to_contain_text('27 Rechenwege noch offen')
        mock.locator('article select').select_option('0')
        page.reload()
        expect(mock.get_by_role('status')).to_contain_text('26 Rechenwege noch offen')
        expect(mock.locator('article select')).to_have_value('0')
        visit('ka2')
        expect(page.locator('.path')).to_contain_text('1/27 richtig')
        print(engine,profile,'Lernpfad und Prüfung bestanden')
        # Das Nachtraining darf die Prüfungsabgabe nicht verändern.
        page.locator('.path').get_by_role('link',name='Gezielt nachüben →').click()
        expect(studio.locator('h1')).to_contain_text('Nachtraining')
        # Nr. 1 ist richtig, für den Rechenweg wurden explizit 0 Punkte vergeben.
        expect(studio.locator('.lw-task')).to_contain_text('35 − 8')
        field=studio.locator('.lw-practice form input').first
        field.fill('40')
        expect(button('Antwort prüfen')).to_be_disabled()
        studio.locator('.lw-practice textarea').fill('35 − 8 = 27\n27 + 19 = 46\n46 − 6 = 40')
        button('Antwort prüfen').click()
        expect(studio).to_contain_text('1 von 27 selbstständig nachgerechnet')
        button('Weiter im Nachtraining').click()
        expect(studio.locator('.lw-task')).to_contain_text('96 : 4')
        width_check()
        studio.get_by_role('link',name='Übungsblatt erstellen').click()
        expect(studio.locator('.lw-sheet .work-grid')).to_have_count(6)
        studio.get_by_label('Lösungsseite').check()
        expect(studio.locator('.lw-key')).to_contain_text('Antwort')
        studio.get_by_label('Aufgabentyp').select_option('0')
        expect(studio.locator('.lw-sheet')).to_contain_text('96 : 4')
        if engine=='chromium':
            assert page.pdf(format='A4').startswith(b'%PDF')
        visit('probe-ka2')
        expect(mock.locator('article select')).to_have_value('0')
        expect(mock.get_by_role('status')).to_contain_text('0 falsch · 26 unbeantwortet')
        expect(mock.get_by_role('status')).to_contain_text('26 Rechenwege noch offen')
        for unit in range(4):
            visit('einheit-'+str(unit))
            expect(studio.locator('.lw-film .unit-figure')).to_be_visible()
            button('Bild vergrößern').click()
            dialog=studio.get_by_role('dialog')
            expect(dialog).to_be_visible()
            dialog.get_by_role('button',name='Weiter').click()
            expect(dialog).to_contain_text('Schritt 2 von 3')
            dialog.get_by_role('button',name='Schließen').click()
            expect(dialog).to_have_count(0)
            width_check()
        print(engine,profile,'Nachtraining, Arbeitsblatt und Bilder bestanden')
        # Größenmix with independent progress, full-page reload and printed solutions.
        visit('ka2')
        page.locator('.path a[href="#groessenmix"]').click()
        mix=page.locator('.gm')
        expect(mix.locator('.gm-example svg')).to_be_visible()
        original=page.viewport_size
        assert original
        if original['width']<500:
            for width in (320,375,390,430):
                page.set_viewport_size(dict(width=width,height=original['height']))
                width_check()
                assert mix.locator('.gm-map button').evaluate_all('els=>els.every(b=>b.offsetWidth>=44&&b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)')
            page.set_viewport_size(original)
        for k,answer in enumerate(['208 cm','2.045 g','145','5,25','5,75','5,5','2050','2006','135','305','330','95']):
            if k<3:
                button('Schritt weiter').click()
                expect(mix.locator('.gm-example')).to_contain_text('Schritt 2 von 3')
                button('Jetzt selbst rechnen').click()
            field=mix.locator('form input')
            if k==2:
                field.fill('225')
                button('Antwort prüfen').click()
                expect(mix.locator('#gm-msg')).to_contain_text('60 Minuten')
                page.reload()
                expect(field).to_have_value('225')
                button('Tipp').click()
                expect(mix.locator('.ka-clock')).to_contain_text('1 h 35 min = 95 min')
                button('+15 min').click()
                expect(mix.locator('.ka-clock')).to_contain_text('1 h 50 min = 110 min')
                width_check()
            if k==3:
                button('Tipp').click()
                button('Lösungsweg').click()
                expect(mix.locator('ol')).to_contain_text('5,25 m')
            field.fill(answer)
            button('Antwort prüfen').click()
            expect(mix.locator('#gm-msg')).to_contain_text('Richtig!')
            width_check()
            button('Auswertung ansehen' if k==11 else 'Nächste Aufgabe').click()
        expect(mix).to_contain_text('12 von 12 gelöst · 10 selbstständig · 2 mit Hilfe')
        expect(mix).to_contain_text('Runde geschafft!')
        if engine=='chromium':
            import fitz
            mix.locator('summary').click()
            for solutions in (False,True):
                mix.get_by_label('Extra Lösungsseite').set_checked(solutions)
                with fitz.open(stream=page.pdf(format='A4'),filetype='pdf') as doc:
                    assert len(doc)==2+int(solutions),[p.get_text()[:100] for p in doc]
                    assert 'Blatt 1' in doc[0].get_text() and 'Blatt 2' in doc[1].get_text()
                    if solutions:
                        assert '95 min' in doc[2].get_text()
        button('Neue Runde').click()
        button('Runde wechseln').click()
        expect(mix.locator('h1')).to_contain_text('Runde 2')
        expect(mix).to_contain_text('0 von 12 gelöst')
        visit('familie')
        expect(page.locator('.gm-report')).to_contain_text('Frühere Runden ansehen (1)')
        visit('ka2')
        expect(page.locator('.path header')).to_contain_text('Tagesziel erreicht')
        print(engine,profile,'Größenmix bestanden')
        assert not errors,errors
        page.close()
    # Newer Chromium can return a Promise. React must never register it as cleanup.
    page=browser.new_page(viewport=dict(width=360,height=650),reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.add_init_script("""const originalScroll=window.scrollTo.bind(window);
        window.scrollTo=(...args)=>{originalScroll(...args);return Promise.resolve()}""")
    page.goto(url.split('#')[0]+'#ka2')
    for route,selector in [('lernstudio','.lw-studio .lw-topic'),('groessenmix','.gm .gm-map'),('einstieg','.path form'),('probe-ka2','.mock'),('fehler-ka2','.lw-studio .lw-head')]:
        page.locator('.path a[href="#'+route+'"]').first.click()
        expect(page.locator(selector).first).to_be_visible()
        assert not errors,errors
        page.locator('main a[href="#ka2"]').first.click()
        expect(page.locator('.path header')).to_be_visible()
        assert not errors,errors
    page.goto(url.split('#')[0]+'#nachtraining')
    expect(page.locator('.retry')).to_be_visible()
    page.locator('.retry a[href="#ka2"]').click()
    expect(page.locator('.path header')).to_be_visible()
    assert not errors,errors
    print(engine,'Rückkehr zum Lernpfad mit asynchronem Scrollen bestanden')
    page.goto(url.split('#')[0]+'#home')
    page.locator('.ka-start a[href="#heute-ka2"]').click()
    day=page.locator('.ka-day')
    day.get_by_role('button',name='Tagesrunde starten').click()
    expect(day.locator('h1')).to_contain_text('1 von 5')
    day.locator('form input').first.fill('60')
    day.get_by_role('button',name='Antwort prüfen').click()
    day.get_by_role('button',name='Weiter in der Runde').click()
    for j in range(2,6):
        expect(day.locator('h1')).to_contain_text(str(j)+' von 5')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        day.get_by_role('button',name='Für später lassen').click()
    expect(day).to_contain_text('1 selbstständig · 0 mit Hilfe · 4 offen')
    day.get_by_role('button',name='Offene Aufgaben wiederholen').click()
    expect(day.locator('h1')).to_contain_text('1 von 4')
    day.locator('a[href="#ka2"]').first.click()
    page.locator('.path nav a[href="#wiederholen-ka2"]').click()
    expect(day).to_contain_text('Heute ist nichts fällig')
    assert not errors,errors
    print(engine,'Tagesrunde und Wiederholung bestanden')
    page.close()
    browser.close()
