import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, resolve, sep } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.UPPER_PLAYWRIGHT || 'playwright');
const directory = resolve('out');
const mimes = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpeg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const file = resolve(directory, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
  if (!file.startsWith(directory + sep)) return response.writeHead(403).end();
  try {
    const body = await readFile(file);
    response.writeHead(200, {'Content-Type':mimes[extname(file)] || 'application/octet-stream'}).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(done => server.listen(0,'127.0.0.1',done));
const base = 'http://127.0.0.1:' + server.address().port;
let browser;

try {
  browser = await chromium.launch({executablePath:process.env.UPPER_BROWSER,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  for (const width of [1440,840,390,320]) {
    const mobile = width < 740;
    const page = await browser.newPage({viewport:{width,height:940},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    page.on('console',message => {if (message.type() === 'error') errors.push(message.text() + ' ' + message.location().url);});
    await page.route(/^https:\/\/maps\.google\.com\//,route => route.fulfill({body:'Mapa interceptado para teste local.'}));
    for (const path of ['/', '/academia/', '/planos/', '/aulas/', '/contato/']) {
      assert.equal((await page.goto(base + path)).status(),200);
      assert.equal(await page.locator('h1').count(),1);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true,'Overflow em ' + width + ' px, ' + path);
      assert.equal(await page.locator('header nav [aria-current=page]').count(),1);
      const hours = page.getByRole('region',{name:'Horário de funcionamento'});
      assert.equal(await hours.count(),path === '/' || path === '/contato/' ? 2 : 1);
      for (const location of await hours.all()) {
        assert.match(await location.textContent(),/Das 5h de segunda às 20h de sábado, sem interrupção/);
        assert.match(await location.textContent(),/Domingos e feriadosDas 10h às 16h/);
      }
      const links = await page.locator('a[href]').evaluateAll(items => [...new Set(items.map(item => item.href))]);
      for (const href of links.filter(value => value.startsWith(base))) {
        const url = new URL(href);
        const response = await page.request.get(url.href);
        assert.equal(response.status(),200,href);
        if (url.hash && url.pathname === path) assert.equal(await page.locator(url.hash).count(),1,href);
      }
      if (process.env.UPPER_QA_DIR && width > 320) {
        await page.screenshot({path:resolve(process.env.UPPER_QA_DIR,(path.split('/')[1] || 'home') + '-' + width + '.png')});
      }
    }
    await page.goto(base);
    assert.ok(await page.locator('.hero-opening').isHidden());
    const hero = page.locator('.home-feature');
    assert.ok(await page.getByRole('heading',{name:'Mais força para sua rotina. Mais movimento para sua vida.'}).isVisible());
    assert.ok(await page.getByRole('heading',{name:'Força que vai além do treino.'}).isVisible());
    assert.ok(await page.getByRole('heading',{name:'O importante é continuar em movimento.'}).isVisible());
    assert.equal(await page.locator('.home-facilities-preview img').count(),2);
    const banner = await hero.locator('.home-photo').boundingBox();
    const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
    assert.ok(Math.abs(banner.x) < 1 && Math.abs(banner.width - viewportWidth) < 1);
    const firstScreen = await page.evaluate(() => ({
      viewport: innerHeight,
      nextSection: document.querySelector('.home-about').getBoundingClientRect().top,
      imageBottom: document.querySelector('.home-photo').getBoundingClientRect().bottom,
    }));
    assert.ok(firstScreen.nextSection >= firstScreen.viewport);
    assert.ok(firstScreen.imageBottom >= firstScreen.viewport);
    assert.equal(await hero.getByRole('link',{name:'Conhecer planos'}).getAttribute('href'),'/planos/');
    assert.equal(await hero.getByRole('link',{name:'Falar pelo WhatsApp'}).getAttribute('href'),'https://wa.me/5548988411621');
    assert.equal(await page.locator('.ambient-orb canvas').count(),0);
    assert.equal(await hero.locator('video').count(),0);
    await hero.getByRole('button',{name:'Banner 2'}).click();
    assert.match(await hero.locator('.hero-media img').getAttribute('src'),/01-poster/);
    assert.equal(await page.getByRole('link',{name:'Desenvolvido por Felizzetti Studios'}).getAttribute('href'),'https://felizzettistudios.com.br/');
    if (mobile) {
      await page.getByRole('button',{name:'Menu',exact:true}).click();
      await page.getByRole('navigation',{name:'Navegação principal'}).getByRole('link',{name:'Academia'}).click();
      await page.waitForURL('**/academia/');
      assert.equal(await page.getByRole('button',{name:'Menu',exact:true}).getAttribute('aria-expanded'),'false');
      await page.getByRole('button',{name:'Menu',exact:true}).click();
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('button',{name:'Menu',exact:true}).getAttribute('aria-expanded'),'false');
    }
    await page.goto(base + '/academia/');
    const commonGallery = page.locator('section[aria-labelledby="areas-comuns"]');
    assert.equal(await commonGallery.locator('.gallery-panel').count(),5);
    assert.equal(await page.locator('.training-gallery .training-grid').count(),3);
    assert.equal(await page.locator('.training-gallery figcaption,.training-gallery .gallery-accordion').count(),0);
    assert.match(await commonGallery.locator('img').first().getAttribute('src'),/circulacao\.webp$/);
    assert.equal(await page.locator('.training-gallery img').count(),12);
    assert.equal(await page.locator('.gallery-panel img[src*="circulacao"]').count(),1);
    assert.equal(await page.locator('.gallery-panel img[src*="letreiro"]').count(),0);
    const galleryChoice = page.getByRole('button',{name:'Espaço kids',exact:true});
    await galleryChoice.focus();
    await page.keyboard.press('Enter');
    assert.equal(await galleryChoice.getAttribute('aria-expanded'),'true');
    assert.equal(await commonGallery.locator('.gallery-panel[data-expanded=true]').count(),1);
    const photo = page.getByRole('button',{name:'Ampliar foto: Espaço kids'});
    await photo.focus();
    await page.keyboard.press('Enter');
    await page.getByRole('dialog',{name:'Espaço kids'}).waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({state:'hidden'});
    assert.equal(await photo.evaluate(button => document.activeElement === button),true);
    await page.goto(base + '/planos/');
    assert.equal(await page.locator('button[disabled]').count(),7);
    assert.equal(await page.locator('.plan-pixel .pixel-card-canvas').count(),3);
    assert.equal(await page.getByText('Confirme valores, formas de pagamento e disponibilidade com a recepção.',{exact:true}).count(),0);
    const comparison = page.locator('.spotlight-comparison');
    assert.equal(await comparison.getAttribute('data-selected-plan'),'');
    assert.equal(await page.getByText(/A arte do plano Mensal indica/).count(),0);
    const picker = comparison.getByRole('radiogroup',{name:'Plano em destaque'});
    await picker.getByRole('radio',{name:'Mensal'}).click();
    assert.equal(await comparison.getAttribute('data-selected-plan'),'mensal');
    assert.ok(await comparison.getByText('Apenas 30 dias',{exact:true}).isVisible());
    const filters = comparison.getByRole('switch',{name:'Mostrar apenas diferenças'});
    assert.equal(await comparison.locator('[data-comparison-row]:visible').count(),9);
    await filters.click();
    assert.equal(await comparison.locator('[data-comparison-row]:visible').count(),2);
    assert.ok(await comparison.getByRole('rowheader',{name:'Pessoas'}).isVisible());
    assert.ok(await comparison.getByRole('rowheader',{name:'Duração'}).isVisible());
    await filters.click();
    await picker.getByRole('radio',{name:'Upper'}).click();
    assert.ok(await comparison.getByText('Plano Completo',{exact:true}).isVisible());
    await page.keyboard.press('Home');
    assert.equal(await picker.getByRole('radio',{name:'Basic'}).getAttribute('aria-checked'),'true');
    assert.equal(await comparison.locator('thead .comparison-plan-cell:visible').count(),width < 700 ? 1 : 4);
    assert.equal(await comparison.getAttribute('data-selected-plan'),'basic');
    await page.goto(base + '/aulas/?grupo=lutas');
    await page.locator('#tab-1[aria-selected=true]').waitFor();
    assert.match(await page.getByRole('status').textContent(),/13 horários/);
    await page.getByLabel('Dia da semana').selectOption('Segunda-feira');
    await page.getByLabel('Modalidade').selectOption('Yoga');
    assert.equal(await page.locator('.schedule-day time').textContent(),'09:00');
    const tab = page.getByRole('tab',{name:'Lutas'});
    await tab.focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByRole('tab',{name:'Spinning'}).getAttribute('aria-selected'),'true');
    await page.getByLabel('Dia da semana').selectOption('Sábado');
    assert.ok(await page.getByText('Nenhuma aula',{exact:false}).isVisible());
    await page.getByLabel('Dia da semana').selectOption('');
    assert.match(await page.getByRole('status').textContent(),/5 horários/);
    await page.getByRole('tab',{name:'Coletivas'}).click();
    assert.match(await page.getByRole('status').textContent(),/52 horários/);
    await page.goto(base + '/contato/');
    const form = page.locator('form');
    await form.locator('fieldset:not([disabled])').waitFor();
    assert.equal(await form.evaluate(node => node.checkValidity()),false);
    await form.getByLabel('Nome',{exact:true}).fill('Pessoa Teste');
    await form.getByLabel('Telefone ou WhatsApp').fill('123');
    await form.getByLabel('E-mail').fill('teste@example.com');
    await form.getByLabel('Assunto').selectOption('Aulas e horários');
    await form.getByLabel('Mensagem',{exact:true}).fill('Mensagem local');
    await form.getByRole('button',{name:'Preparar mensagem'}).click();
    assert.equal(await form.evaluate(node => node.checkValidity()),false);
    await form.getByLabel('Telefone ou WhatsApp').fill('(48) 99999-9999');
    await form.getByRole('button',{name:'Preparar mensagem'}).click();
    const draft = new URL(await form.getByRole('link',{name:'Abrir mensagem no WhatsApp'}).getAttribute('href'));
    assert.equal(draft.pathname,'/5548988411621');
    assert.match(draft.searchParams.get('text'),/Mensagem local/);
    await form.getByLabel('Mensagem',{exact:true}).fill('Mensagem alterada');
    assert.equal(await form.getByRole('link',{name:'Abrir mensagem no WhatsApp'}).count(),0);
    assert.equal(await page.getByRole('link',{name:'Abrir no Google Maps'}).count(),1);
    assert.deepEqual(errors,[]);
    console.log('Cinco rotas e fluxos verificados em ' + width + ' px.');
    await page.close();
  }

  for (const width of [390,1920]) {
    const motion = await browser.newPage({viewport:{width,height:900},reducedMotion:'no-preference'});
    await motion.goto(base);
    assert.ok(await motion.locator('.hero-opening').evaluate(overlay => overlay.getBoundingClientRect().bottom >= innerHeight));
    const states = await motion.locator('.hero-opening').evaluate(overlay => {
      const brand = overlay.querySelector('.hero-flight');
      const glyphs = [...overlay.querySelectorAll('.hero-glyph')];
      const sparks = [...overlay.querySelectorAll('.hero-spark')];
      const animations = overlay.getAnimations({subtree:true});
      animations.forEach(animation => animation.pause());
      return [150, 410, 505, 950, 2800, 3650, 4160].map(time => {
        animations.forEach(animation => { animation.currentTime = time; });
        return {
          letters:glyphs.filter(glyph => Number(getComputedStyle(glyph).opacity) > .5).map(glyph => glyph.textContent).join(''),
          sparks:sparks.some(spark => Number(getComputedStyle(spark).opacity) > .1),
          y:brand.getBoundingClientRect().y,
          backdrop:Number(getComputedStyle(overlay,'::before').opacity),
          visibility:getComputedStyle(overlay).visibility,
        };
      });
    });
    assert.equal(states[0].visibility,'visible');
    assert.equal(states[0].letters,'');
    assert.equal(states[1].letters,'U');
    assert.equal(states[2].sparks,true);
    assert.ok(states[3].letters.length > 1 && states[3].letters.length < 8);
    assert.equal(states[4].letters,'UPPERFIT');
    assert.equal(states[4].backdrop,1);
    assert.ok(states[5].y < states[4].y);
    assert.ok(states[5].backdrop < 1);
    assert.equal(states[6].visibility,'hidden');
    console.log('Formação progressiva, impacto e revelação verificados em ' + width + ' px.');
    await motion.close();
  }

  const effects = await browser.newPage({viewport:{width:1440,height:950}});
  await effects.goto(base);
  await effects.locator('.visit').scrollIntoViewIfNeeded();
  await effects.locator('.orb-container[data-webgl=ready]').waitFor();
  await effects.goto(base + '/planos/');
  const stage = effects.locator('.comparison-stage');
  await effects.getByRole('switch',{name:'Mostrar apenas diferenças'}).click();
  assert.ok(await stage.evaluate(node => node.getAnimations().length > 0));
  await effects.getByRole('radio',{name:'Basic',exact:true}).click();
  assert.equal(await effects.locator('.spotlight-comparison').getAttribute('data-selected-plan'),'basic');
  for (const card of await effects.locator('.plan-pixel').all()) {
    await card.hover();
    await card.locator('xpath=self::*[@data-active="true"]').waitFor();
  }
  await effects.close();

  for (const width of [390, 1920]) {
    const mediaPage = await browser.newPage({viewport:{width,height:850},hasTouch:width===390,isMobile:width===390});
    await mediaPage.goto(base);
    assert.equal(await mediaPage.locator('.hero-media video').count(),0);
    const first = mediaPage.locator('.hero-media video[data-playing=true]');
    await first.waitFor({state:'attached',timeout:12000});
    const oldClip = await first.elementHandle();
    assert.match(await first.getAttribute('src'),/01\.mp4$/);
    assert.ok(await first.evaluate(video => Math.abs(video.duration - 6) <= .05 && video.videoWidth === 1920));
    assert.ok(await first.evaluate(video => video.muted && video.loop && video.playsInline && !video.controls));
    assert.equal(await first.evaluate(video => getComputedStyle(video).objectFit),width === 390 ? 'cover' : 'contain');
    await mediaPage.getByRole('button',{name:'Banner 2'}).click();
    const second = mediaPage.locator('.hero-media video[data-playing=true]');
    await second.waitFor({state:'attached',timeout:12000});
    assert.match(await second.getAttribute('src'),/02\.mp4$/);
    assert.ok(await second.evaluate(video => Math.abs(video.duration - 10) <= .05 && video.videoWidth === 1280));
    assert.equal(await second.evaluate(video => getComputedStyle(video).objectFit),width === 390 ? 'cover' : 'contain');
    assert.ok(await second.evaluate(video => {
      const box = video.getBoundingClientRect();
      const hero = video.closest('.home-feature').getBoundingClientRect();
      const shownWidth = Math.min(box.width, box.height * video.videoWidth / video.videoHeight);
      return Math.abs(shownWidth - document.documentElement.clientWidth) < 1 &&
        Math.abs(box.top - hero.top) < 1 && Math.abs(box.bottom - hero.bottom) <= 1;
    }));
    assert.ok(await second.evaluate(video => video.muted && video.loop && video.playsInline && !video.controls));
    assert.ok(await oldClip.evaluate(video => video.paused && !video.isConnected));
    assert.equal(await mediaPage.locator('.hero-media video').count(),1);
    await mediaPage.locator('footer').scrollIntoViewIfNeeded();
    await mediaPage.waitForFunction(() => document.querySelector('.hero-media video').paused);
    await mediaPage.close();
  }

  const fallback = await browser.newPage({viewport:{width:1440,height:950}});
  await fallback.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : get.call(this,type,...args);
    };
  });
  await fallback.goto(base);
  await fallback.locator('.visit').scrollIntoViewIfNeeded();
  await fallback.locator('.orb-container canvas').waitFor();
  assert.equal(await fallback.locator('.orb-container[data-webgl=ready]').count(),0);
  assert.ok(await fallback.locator('.orb-fallback').isVisible());
  console.log('Orb WebGL2, fallback e ativação do PixelCard verificados.');
  await fallback.close();

  assert.equal((await fetch(base + '/robots.txt')).status,200);
  assert.match(await (await fetch(base + '/sitemap.xml')).text(),/\/aulas\//);
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}

