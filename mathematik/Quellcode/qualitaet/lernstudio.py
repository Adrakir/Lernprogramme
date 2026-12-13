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
        assert not errors,errors
        page.close()
    browser.close()
