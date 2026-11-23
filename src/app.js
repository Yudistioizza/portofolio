import { DATA } from './data.js';

// Gedung Yudistio: lift, lantai, dan adegan pixel. Semua isi teks ada di data.js.
window.DATA = DATA;
  const D = window.DATA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wib = () => new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 6e4);
  const tags = a => `<div class="tags">${a.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;

  /* ───────── isi statis ───────── */
  $('#drawers').innerHTML = D.jobs.map((j, i) => `<div class="drawer"><button type="button" aria-expanded="${i === 0}" aria-controls="dr${i}"><span class="w mono">${j.when}</span><span class="r"><b>${esc(j.role)}</b><span>${esc(j.org)}</span></span><span class="h"></span></button><div class="c" id="dr${i}" ${i ? 'hidden' : ''}><ul class="ticks">${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><div style="margin-top:12px">${tags(j.tech)}</div></div></div>`).join('');
  $$('#drawers button').forEach(b => b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.nextElementSibling.hidden = !o; });
  $('#edu').innerHTML = `${D.edu.school}<br>${D.edu.degree}, ${D.edu.gpa}<br>${D.edu.thesis}<br>${D.edu.lead}`;
  $('#certs').innerHTML = D.certs.map(c => `<li>${esc(c)}</li>`).join('');
  $('#racks').innerHTML = D.stack.map(r => `<div class="rack"><h3>${r.name}<small>${r.sub}</small></h3>${Object.entries(r.items).map(([k, v]) => `<button type="button" aria-pressed="false" data-u="${esc(v.join(', '))}">${esc(k)}</button>`).join('')}</div>`).join('');
  $('#racks').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#racks button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#rackSay').innerHTML = `<b>${b.textContent}</b> dipakai di ${b.dataset.u}.`; };
  const cols = ['#0b7fb0', '#c8501f', '#4d7a2a'];
  $('#shops').innerHTML = D.clients.map((c, i) => `<article class="shop" style="--c:${cols[i]}"><div class="awn"></div><div class="pic">${c.img ? `<img src="/img/${c.img}.jpg" alt="Tampilan situs ${esc(c.name)}">` : esc(c.name)}</div><div class="tx"><h3>${esc(c.name)}</h3><p class="mono">${esc(c.kind)}</p><p>${esc(c.text)}</p><p class="mono">${esc(c.tech)}<br>Oleh ${esc(c.by)}</p>${c.url ? `<a class="btn small" href="${c.url}" target="_blank" rel="noopener">Kunjungi situs</a>` : ''}</div></article>`).join('');
  $('#links').innerHTML = `<a href="mailto:${D.email}">${D.email}</a><a href="https://wa.me/${D.wa}" target="_blank" rel="noopener">${D.waShow}</a><a href="${D.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${D.github}" target="_blank" rel="noopener">GitHub</a><a href="https://yiak.dev" target="_blank" rel="noopener">yiak.dev</a>`;
  $('#mailBtn').href = `mailto:${D.email}?subject=${encodeURIComponent('Kesempatan kerja untuk Yudistio')}`;

  const demos = {
    ruang: `<div class="demo" id="dRuang"><header><b>Coba pesan Ruang Semeru</b><span>data contoh</span></header><div class="slots" id="slots"></div><p class="say" id="slotSay" aria-live="polite">Pilih jam yang kosong. Atau coba rebut jam yang sudah terisi.</p></div>`,
    kos: `<div class="demo"><header><b>Denah Gedung Kenanga</b><span>data contoh</span></header><div class="kosgrid" id="kos"></div><p class="say" id="kosSay" aria-live="polite"></p></div>`,
    apphub: `<div class="demo"><header><b>Papan direktori</b><span>data contoh</span></header><div class="search"><input id="q" placeholder="Cari aplikasi, misalnya cuti" aria-label="Cari aplikasi"></div><div class="board" id="board" aria-live="polite"></div></div>`,
    insight: `<div class="demo"><header><b>Masuk sebagai</b><span>data contoh</span></header><div class="seg" id="roles" role="group" aria-label="Pilih role"></div><div class="mons" id="mons"></div></div>`
  };
  const theme = { ruang: ['#dcdef4', '#4a42b0'], kos: ['#f7df9f', '#805200'], apphub: ['#c9e6dc', '#0b6653'], insight: ['#c8d8e8', '#1d4a73'] };
  const hint = { ruang: 'Coba rebut jam yang sudah terisi.', kos: 'Klik kamarnya, lampunya ikut.', apphub: 'Ketik "cuti". Serius.', insight: 'Coba masuk sebagai Viewer.' };
  const keys = Object.keys(D.projects), f3 = $('#f3');
  $('#ptabs').innerHTML = keys.map((k, i) => { const p = D.projects[k]; return `<button type="button" role="tab" id="pt-${k}" aria-controls="pp-${k}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-k="${k}" style="--c:${theme[k][1]}"><b>${p.title}</b><small>${p.sub}</small></button>`; }).join('');
  $('#ppanes').innerHTML = keys.map((k, i) => { const p = D.projects[k]; return `<div class="pane" role="tabpanel" id="pp-${k}" aria-labelledby="pt-${k}" ${i ? 'hidden' : ''}><h3 class="ptitle">${p.title}. ${p.sub}</h3><div class="two"><div><dl class="kv"><div><dt>Masalah</dt><dd>${esc(p.problem)}</dd></div><div><dt>Yang saya bangun</dt><dd>${esc(p.built)}</dd></div><div><dt>Bukti</dt><dd><ul class="ticks">${p.proof.map(x => `<li>${esc(x)}</li>`).join('')}</ul></dd></div></dl><div style="margin-top:16px">${tags(p.stack)}</div><div class="acts"><a class="btn solid" style="background:var(--a);border-color:var(--a)" href="${p.code}" target="_blank" rel="noopener">Lihat kode</a><a class="btn" href="#f1">Butuh yang seperti ini?</a></div></div><div>${demos[k]}<div class="shots">${p.img.map(im => `<button type="button" data-img="/img/${im}.jpg" aria-label="Perbesar tangkapan layar ${p.title}"><img src="/img/${im}.jpg" alt="" loading="lazy"></button>`).join('')}</div></div></div></div>`; }).join('');
  let tab = keys[0];
  const setTab = (k, talk) => {
    tab = k; f3.style.setProperty('--w', theme[k][0]); f3.style.setProperty('--a', theme[k][1]);
    $$('#ptabs button').forEach(x => { const on = x.dataset.k === k; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    keys.forEach(x => $('#pp-' + x).hidden = x !== k);
    if (talk) say('3', hint[k]);
  };
  $('#ptabs').onclick = e => { const x = e.target.closest('button'); if (x) setTab(x.dataset.k, true); };
  $('#ptabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const k = keys[(keys.indexOf(tab) + d + keys.length) % keys.length]; setTab(k, true); $('#pt-' + k).focus(); };
  const dlg = $('#dlg');
  document.addEventListener('click', e => { const b = e.target.closest('[data-img]'); if (b) { $('img', dlg).src = b.dataset.img; dlg.showModal(); } });
  dlg.onclick = () => dlg.close();

  /* ───────── demo 6: rapat ───────── */
  const S = { slots: [['09.00', 'Dewan'], ['10.00', 'Dewan'], ['11.00', null], ['12.00', null], ['13.00', 'Audit'], ['14.00', null], ['15.00', 'Vendor']], seats: 2, kos: [2, 2, 2, 0, 0, 2, 2, 2, 0, 2, 2, 2, 1, 1, 2], role: 'Admin' };
  const drawSlots = () => $('#slots').innerHTML = S.slots.map(([t, w], i) => `<button type="button" data-i="${i}" class="${w === 'Anda' ? 'mine' : w ? 'busy' : ''}">${t}<small>${w || 'kosong'}</small></button>`).join('');
  drawSlots();
  $('#slots').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, s = S.slots[i];
    if (s[1] === 'Anda') { s[1] = null; S.seats--; $('#slotSay').textContent = `Jam ${s[0]} dilepas. Orang lain langsung bisa memesan.`; }
    else if (s[1]) { const f = S.slots.slice(i).concat(S.slots).find(x => !x[1]); $('#slotSay').innerHTML = `<b>Bentrok</b> dengan rapat ${s[1]}. ${f ? `Jam kosong berikutnya ${f[0]}.` : 'Hari ini penuh.'}`; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); say('3', 'Nah, ketahuan bentrok.'); return; }
    else { s[1] = 'Anda'; S.seats++; $('#slotSay').textContent = `Jam ${s[0]} terpesan. Di aplikasi aslinya, undangan sudah masuk ke Outlook.`; say('3', 'Satu kursi terisi.'); }
    drawSlots();
  };

  /* ───────── demo 5: kos ───────── */
  const names = ['kosong', 'booking', 'terisi'], harga = 1200000;
  const drawKos = () => {
    let h = ''; for (let r = 0; r < 3; r++) { h += `<i>L${3 - r}</i>`; for (let c = 0; c < 5; c++) { const i = r * 5 + c; h += `<button type="button" data-i="${i}" class="k${S.kos[i]}">K${3 - r}0${c + 1}<small>${names[S.kos[i]]}</small></button>`; } }
    $('#kos').innerHTML = h; const t = S.kos.filter(x => x === 2).length;
    $('#kosSay').innerHTML = `Terisi <b>${t} dari 15</b> kamar, ${Math.round(t / 15 * 100)}%. Sewa sebulan <b>Rp${(t * harga).toLocaleString('id-ID')}</b>. Klik kamar untuk mengubahnya.`;
  };
  drawKos();
  $('#kos').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; S.kos[i] = (S.kos[i] + 1) % 3; drawKos(); $(`#kos [data-i="${i}"]`).focus(); };

  /* ───────── demo 4: katalog ───────── */
  const apps = [['HR Connect', 'SDM', 'cuti izin absensi gaji karyawan'], ['e-Sign Hub', 'Hukum', 'tanda tangan dokumen'], ['Procure Pro', 'Keuangan', 'pengadaan vendor beli tender'], ['IT Desk', 'TI', 'tiket laptop password rusak'], ['Ruang', 'Operasional', 'rapat meeting booking'], ['Sales Board', 'Penjualan', 'target penjualan pelanggan'], ['Fleet Track', 'Operasional', 'mobil kendaraan dinas']];
  const drawBoard = () => { const q = $('#q').value.trim().toLowerCase(); const r = apps.filter(a => a.join(' ').toLowerCase().includes(q)).slice(0, 5); $('#board').innerHTML = r.length ? r.map(a => `<div>${a[0]}<span>${a[1]}</span></div>`).join('') : '<div>Tidak ada yang cocok<span>coba lagi</span></div>'; };
  drawBoard(); $('#q').oninput = drawBoard;

  /* ───────── demo 3: role ───────── */
  const mons = [['Operasional', [60, 72, 55, 88, 70, 92]], ['Keuangan', [40, 55, 62, 58, 74, 80]], ['Penjualan', [80, 66, 72, 90, 85, 96]], ['Strategi', [30, 42, 50, 66, 70, 84]]];
  const acc = { Admin: 4, Analis: 4, Viewer: 1 };
  const drawRole = () => {
    $('#roles').innerHTML = Object.keys(acc).map(r => `<button type="button" aria-pressed="${r === S.role}">${r}</button>`).join('');
    $('#mons').innerHTML = mons.map(([n, v], i) => i < acc[S.role] ? `<div class="mon"><b>${n}</b><div class="bars">${v.map(x => `<u style="height:${x}%"></u>`).join('')}</div></div>` : `<div class="mon lock"><b>${n}</b><em>Bukan hak role ini</em></div>`).join('') + (S.role === 'Admin' ? '<div class="mon" style="grid-column:1/-1;min-height:0"><b>Menu manajemen</b><em>kelola menu, pengguna, dan role</em></div>' : '');
  };
  drawRole(); $('#roles').onclick = e => { const b = e.target.closest('button'); if (b) { S.role = b.textContent; drawRole(); if (S.role === 'Viewer') say('3', 'Maaf, tiga layar dikunci.'); } };

  /* ───────── YIAK brief ───────── */
  const pick = new Set(['Toko online']);
  const drawBrief = () => {
    $('#need').innerHTML = D.services.map(s => `<button type="button" aria-pressed="${pick.has(s)}">${s}</button>`).join('');
    const biz = $('#biz').value.trim(), msg = `Halo YIAK, saya${biz ? ' dari ' + biz : ''} membutuhkan ${pick.size ? [...pick].join(', ').toLowerCase() : 'konsultasi'}. Saya menemukan Anda dari portofolio Yudistio. Bisa kita bicara?`;
    $('#brief').textContent = msg; $('#waBtn').href = `https://wa.me/${D.wa}?text=${encodeURIComponent(msg)}`;
  };
  drawBrief(); $('#biz').oninput = drawBrief;
  $('#need').onclick = e => { const b = e.target.closest('button'); if (!b) return; const t = b.textContent; pick.has(t) ? pick.delete(t) : pick.add(t); drawBrief(); };

  /* ───────── mode tangga ───────── */
  const P = Object.values(D.projects);
  $('#stairs').innerHTML = `<h1>Yudistio <em>Izza</em> Al Farisi</h1><p class="lede">Application developer dan project manager untuk sistem kerja perusahaan. Bekasi, Indonesia.</p><p class="links" style="margin-top:12px">${$('#links').innerHTML}</p><div class="acts"><a class="btn solid" href="/Yudistio%20Izza%20Al%20Farisi_CV.pdf" target="_blank" rel="noopener">Unduh CV</a><button class="btn" type="button" id="backLift">Kembali ke lift</button></div>
  <h2>Pengalaman</h2>${D.jobs.map(j => `<article><h3>${esc(j.role)}</h3><p class="m">${esc(j.org)}, ${j.place}. ${j.when}</p><ul>${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join('')}
  <h2>Proyek</h2>${P.map(p => `<article><h3>${p.title}. ${p.sub}</h3><p>${esc(p.built)}</p><p class="m">${p.proof.map(esc).join('. ')}.</p><p class="m">${p.stack.join(', ')}. <a href="${p.code}">Kode</a></p></article>`).join('')}${D.clients.map(c => `<article><h3>${c.name}. ${c.kind}</h3><p>${esc(c.text)}</p><p class="m">${c.tech}. Oleh ${c.by}. ${c.url ? `<a href="${c.url}">${c.url.replace('https://', '')}</a>` : ''}</p></article>`).join('')}
  <h2>Tech stack</h2>${D.stack.map(s => `<p><b>${s.sub}</b> ${Object.keys(s.items).join(', ')}</p>`).join('')}
  <h2>Pendidikan dan sertifikat</h2><p>${$('#edu').innerHTML}</p><ul>${D.certs.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
  <h2>Proyek bersama YIAK</h2><p>YIAK adalah software house saya bersama Alvito Kurnia Fahrio. Website, toko online, dan sistem internal. <a href="https://yiak.dev">yiak.dev</a></p>`;
  const stairs = on => { document.body.classList.toggle('stairs-on', on); root.classList.toggle('lift', !on); if (!on) { at = 0; want = 0; lastSet = 0; } $('#toStairs').innerHTML = on ? 'Naik lift' : '<span><span class="lg">Lewat t</span><span class="sm">T</span>angga</span>'; scrollTo({ top: 0, behavior: 'instant' }); requestAnimationFrame(sizeAll); };
  $('#toStairs').onclick = () => stairs(!document.body.classList.contains('stairs-on')); $('#backLift').onclick = () => stairs(false);

  /* ───────── tema: ikut jam WIB ───────── */
  const setTheme = d => { root.dataset.theme = d ? 'dark' : 'light'; $('#theme').textContent = d ? 'Siang' : 'Malam'; drawSky(); };

  /* ───────── papan nama atap ───────── */
  const mk = (t, off) => [...t].map((c, i) => `<button type="button" tabindex="-1" class="${i + off === 3 ? 'flick' : ''}">${c}</button>`).join('');
  $('#sign').innerHTML = mk('Yudistio', 0) + `<span class="i">${mk('izza', 8)}</span>`;
  $('#sign').onclick = e => { const b = e.target.closest('button'); if (b) { b.classList.toggle('off'); const off = $$('#sign .off').length; say('R', off > 11 ? 'Gelap. Puas?' : off ? 'Hei, jangan dimatikan.' : 'Nah, terang lagi.'); } };

  /* ───────── sprite ───────── */
  const BASE = ['....kkkkkk....', '...khhhhhhk...', '..khhhHHhhhk..', '..khhhhhhhhk..', '..khssssshhk..', '..ksssssssdk..', '..kskssskssk..', '..ksssssssdk..', '..ksshhhssdk..', '...kssssddk...', '....kkddkk....', '..kkmwttwmkk..', '.kmmmwttwmmmk.', '.kmMmmttmmMmk.', '.kmMmmttmmMmk.', '.kmMmmmmmmMmk.', '.kskmmmmmmksk.', '..kkppppppkk..'];
  const LEG = { idle: ['...kppkkppk...', '...kppkkppk...', '...kppkkppk...', '..kbbbkkbbbk..'], a: ['...kppkkppk...', '..kppk..kppk..', '..kppk..kppk..', '.kbbbk..kbbbk.'], b: ['...kpppppk....', '....kpppk.....', '....kpppk.....', '....kbbbbk....'] };
  const PAL = { k: '#120c0e', h: '#2c1d1b', H: '#4d352f', s: '#f0bd91', d: '#cf9570', w: '#fff', m: '#7a2041', M: '#531129', t: '#14100f', p: '#262b36', b: '#0c0d10' };
  const skin = o => ({ ...PAL, ...o });
  const ALV = skin({ m: '#1f8f8c', M: '#12605e', w: '#1f8f8c', t: '#e8f3f1', h: '#151515', H: '#333', p: '#3d4b63' });
  const SATPAM = skin({ m: '#e9eef2', M: '#b6c3cc', t: '#1c2b4d', w: '#e9eef2', h: '#16233f', H: '#1f3157', p: '#16233f' });
  const ORG0 = [skin({ m: '#3b4a9e', M: '#27316f' }), skin({ m: '#c8501f', M: '#8e3513', h: '#4a2c14' }), skin({ m: '#2f7d4f', M: '#1d5535', h: '#111' }), skin({ m: '#8a6d1c', M: '#5e4910' }), skin({ m: '#555f6b', M: '#39414b' })];
  const ORG = ORG0.map(p => ({ ...p, t: p.M, w: p.m }));
  function man(g, x, y, o = {}) {
    const pal = o.pal || PAL, rows = BASE.concat(LEG[o.leg || 'idle']);
    for (let j = 0; j < rows.length; j++) {
      if (o.cut && j >= o.cut) break;
      for (let i = 0; i < 14; i++) {
        let c = rows[j][i]; if (c === '.') continue;
        if (j === 6 && o.blink && i > 2 && i < 11 && c === 'k') c = 'd';
        if (pal !== PAL && j === 8 && c === 'h') c = 's';
        if (o.panic && j === 8 && c === 'h') c = 'k';
        g.fillStyle = pal[c]; g.fillRect((x + (o.flip ? 13 - i : i)) | 0, (y + j) | 0, 1, 1);
      }
    }
    if (o.panic) { g.fillStyle = pal.s; g.fillRect(x, y + 6, 2, 5); g.fillRect(x + 12, y + 6, 2, 5); }
    if (o.cup) { g.fillStyle = '#fff'; g.fillRect(x + 12, y + 14, 3, 3); g.fillRect(x + 15, y + 15, 1, 1); }
  }
  const CAT = ['..k...k.......', '..kok.kok.....', '..kooooook....', '..kokookok....', '..kooooook.k..', '...koooook.kk.', '..koowwook..k.', '..koowwooook..', '..kooooooook..', '..kokooookok..', '..kk.kkkk.kk..'];
  const catDraw = (g, flick) => { g.clearRect(0, 0, 14, 11); CAT.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; if (flick && j > 3 && j < 7 && i > 10) return; g.fillStyle = { k: '#1a1210', o: '#e8913a', w: '#fff3e0' }[c]; g.fillRect(i, j, 1, 1); })); };

  /* ───────── adegan per lantai (koordinat piksel logis) ───────── */
  const dark = () => root.dataset.theme === 'dark';
  const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w | 0, h | 0); };
  const B = (g, x, y, w, h, c, k = '#14201f') => { R(g, x, y, w, h, k); R(g, x + 1, y + 1, w - 2, h - 2, c); };
  const plant = (g, x, f) => { B(g, x, f - 7, 8, 7, '#b5532c'); [[1, -14, 2, 7], [4, -18, 2, 11], [6, -13, 2, 6], [-1, -12, 3, 2], [6, -15, 4, 2]].forEach(p => R(g, x + p[0], f + p[1], p[2], p[3], '#2c8a57')); };
  const floorLine = (g, W, H, c) => { R(g, 0, H - 4, W, 4, '#14201f'); R(g, 0, H - 3, W, 2, c); };
  const scenes = {
    R(g, W, H, t) {
      const f = H - 4; R(g, 0, f - 5, W, 5, '#6f7f7f'); R(g, 0, f - 6, W, 1, '#14201f');
      const x = Math.max(60, W * .42);
      B(g, x, f - 34, 26, 22, '#e8731f'); R(g, x + 2, f - 29, 22, 1, '#b8530d'); R(g, x + 2, f - 22, 22, 1, '#b8530d'); B(g, x + 5, f - 38, 16, 4, '#b8530d');
      R(g, x + 3, f - 12, 2, 8, '#14201f'); R(g, x + 21, f - 12, 2, 8, '#14201f'); R(g, x + 3, f - 9, 20, 1, '#14201f');
      const a = x + 50; if (a + 22 < W - RS - 4) { B(g, a, f - 16, 22, 12, '#dfe7e6'); R(g, a + 4, f - 13, 14, 7, '#8da3a2'); const s = (t * 8 | 0) % 2; R(g, a + (s ? 10 : 6), f - 13, s ? 2 : 10, s ? 7 : 2, '#4d6261'); }
      const n = W - 70, an = Math.min(36, f - 8); R(g, n, f - an - 4, 2, an, '#14201f'); for (let i = 0; i < 4; i++) R(g, n - 6 + i, f - an + i * 7, 14 - i * 2, 1, '#14201f'); R(g, n - 1, f - an - 7, 4, 3, (t * 1.5 | 0) % 2 ? '#ff4d3d' : '#7a1c15');
      const l = a + 40; if (l < n - 60) { R(g, l, f - 24, 1, 20, '#14201f'); R(g, l + 40, f - 24, 1, 20, '#14201f'); R(g, l, f - 23, 40, 1, '#14201f'); const w = Math.sin(t * 2) * 1; R(g, l + 5, f - 22, 9, 10 + w, '#7a2041'); R(g, l + 18, f - 22, 7, 8 - w, '#fff'); R(g, l + 29, f - 22, 6, 12 + w, '#2dd4d4'); }
      floorLine(g, W, H, '#4c5959');
    },
    6(g, W, H, t) {
      const f = H - 4, x = W * .34; B(g, x, f - 18, 56, 3, '#8a5a34'); R(g, x + 3, f - 15, 3, 15, '#5c3a20'); R(g, x + 50, f - 15, 3, 15, '#5c3a20');
      B(g, x + 8, f - 36, 26, 16, '#0f1c22'); R(g, x + 19, f - 20, 4, 2, '#14201f'); for (let i = 0; i < 5; i++) R(g, x + 10 + (i % 3) * 2, f - 34 + i * 3, 4 + ((i * 5 + (t * 3 | 0)) % 14), 1, ['#2dd4d4', '#ffd45c', '#fff', '#7ee0a5', '#ff8d6a'][i]);
      R(g, x + 42, f - 23, 5, 5, '#fff'); R(g, x + 47, f - 22, 1, 2, '#fff'); const s = (t * 3 | 0) % 4; R(g, x + 43 + s % 2, f - 27 - s, 1, 2, '#ffffffaa');
      B(g, x + 16, f - 12, 12, 3, '#7a2041'); R(g, x + 21, f - 9, 2, 6, '#14201f'); R(g, x + 17, f - 3, 10, 2, '#14201f');
      const b = x + 90; B(g, b, f - 44, 54, 28, '#fff'); [['#ffd45c', 4, 5], ['#2dd4d4', 16, 5], ['#ff8d6a', 28, 5], ['#ffd45c', 4, 16], ['#b7a2ff', 28, 16]].forEach(p => R(g, b + p[1], f - 44 + p[2], 9, 8, p[0])); R(g, b + 41, f - 38, 9, 1, '#14201f'); R(g, b + 41, f - 34, 7, 1, '#14201f'); R(g, b + 41, f - 30, 9, 1, '#14201f');
      if (b + 80 < W - RS) plant(g, b + 72, f); floorLine(g, W, H, '#c39a6b');
    },
    5(g, W, H, t) {
      const f = H - 4; for (let k = 0, x = W * .3; x < W - RS - 72; x += 26, k++) { B(g, x, f - 40, 20, 40, '#1a2226'); for (let j = 0; j < 7; j++) { R(g, x + 2, f - 37 + j * 5, 16, 3, '#2d393f'); for (let i = 0; i < 4; i++) R(g, x + 4 + i * 3, f - 36 + j * 5, 1, 1, ((k * 7 + j * 3 + i * 5 + (t * 6 | 0)) % 5) ? '#3a4a50' : ['#46e08b', '#ffd45c', '#2dd4d4'][(k + i) % 3]); } }
      const cx = W - RS - 30, cy = f - 24; R(g, cx - 18, f - 6, 36, 6, '#4c5a6b'); g.fillStyle = '#14201f'; g.beginPath(); g.arc(cx, cy, 15, 0, 7); g.fill(); g.fillStyle = '#c9a227'; g.beginPath(); g.arc(cx, cy, 13, 0, 7); g.fill(); for (let i = 0; i < 6; i++) { const a = t * 1.5 + i * Math.PI / 3; R(g, cx + Math.cos(a) * 9 - 1, cy + Math.sin(a) * 9 - 1, 3, 3, '#14201f'); } R(g, cx - 2, cy - 2, 4, 4, '#14201f'); floorLine(g, W, H, '#8794a6');
    },
    4(g, W, H, t) {
      const f = H - 4; let x = W * .3; for (let k = 0; x < W - 60; x += 24, k++) { const h = k % 3 === 1 ? 30 : 38; B(g, x, f - h, 20, h, k % 2 ? '#9aa8a6' : '#7f8f8d'); for (let j = 0; j < (h / 10 | 0); j++) { B(g, x + 2, f - h + 2 + j * 9, 16, 8, '#b9c6c4'); R(g, x + 7, f - h + 5 + j * 9, 6, 1, '#14201f'); } if (k % 3 === 1) B(g, x + 3, f - h - 7, 13, 7, '#c08a4e'); }
      const d = wib(), cx = W * .3 - 22, cy = f - 34; if (cx > 60) { g.fillStyle = '#14201f'; g.beginPath(); g.arc(cx, cy, 9, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill(); const hand = (a, l, c) => { for (let i = 0; i < l; i++) R(g, cx + Math.sin(a) * i, cy - Math.cos(a) * i, 1, 1, c); }; hand((d.getHours() % 12 + d.getMinutes() / 60) / 12 * 6.283, 5, '#14201f'); hand(d.getMinutes() / 60 * 6.283, 7, '#7a2041'); } floorLine(g, W, H, '#8a5560');
    },
    ruang(g, W, H, t) {
      const f = H - 4, x = W * .3, w = Math.min(130, W * .48); B(g, x + w * .3, f - 50, w * .4, 22, '#fff'); R(g, x + w * .35, f - 33, w * .08, 2, '#4a42b0'); R(g, x + w * .46, f - 40, w * .08, 9, '#2dd4d4'); R(g, x + w * .57, f - 45, w * .08, 14, '#7a2041');
      const n = 5; for (let i = 0; i < n; i++) { const sx = x + 8 + i * (w - 26) / (n - 1); B(g, sx - 1, f - 22, 14, 16, '#4a42b0'); if (i < S.seats) man(g, sx - 1, f - 29 + ((t * 2 + i | 0) % 4 === 0 ? 1 : 0), { pal: ORG[i], cut: 17, blink: ((t * 2 + i) | 0) % 9 === 0 }); }
      B(g, x - 4, f - 14, w + 8, 5, '#8a5a34'); R(g, x + 6, f - 9, 3, 9, '#5c3a20'); R(g, x + w - 9, f - 9, 3, 9, '#5c3a20'); if (x + w + 30 < W - RS) plant(g, x + w + 20, f); floorLine(g, W, H, '#8c88c8');
    },
    kos(g, W, H, t) {
      const f = H - 4, n = 5, x0 = W * .26, rw = Math.min(44, (W - x0 - 30) / n | 0);
      for (let i = 0; i < n; i++) { const x = x0 + i * rw, s = S.kos[i], lit = s === 2; B(g, x, f - 44, rw + 1, 44, lit ? '#ffe9a6' : s === 1 ? '#d8ccf2' : '#57625f'); R(g, x + rw / 2, f - 43, 1, 6, '#14201f'); R(g, x + rw / 2 - 2, f - 37, 5, 2, lit ? '#fff' : '#39423f'); B(g, x + 4, f - 10, rw - 14, 5, '#6b4a2c'); R(g, x + 5, f - 13, rw - 16, 4, lit ? ['#7a2041', '#2dd4d4', '#e8731f', '#4a42b0', '#2c8a57'][i] : '#8c9794'); B(g, x + 4, f - 34, 9, 10, dark() ? '#1a2744' : '#9fd6e4'); if (lit) man(g, x + rw - 16, f - 22, { pal: ORG[i], blink: ((t * 3 + i * 2) | 0) % 8 === 0, flip: i % 2 }); if (s === 1) { B(g, x + rw - 15, f - 8, 9, 8, '#c08a4e'); B(g, x + rw - 13, f - 13, 6, 5, '#c08a4e'); } }
      floorLine(g, W, H, '#b98a2e');
    },
    apphub(g, W, H, t) {
      const f = H - 4, x = W * .36; B(g, x, f - 46, 48, 40, '#10181a'); for (let j = 0; j < 6; j++) { const l = 14 + ((j * 13 + (t | 0) * 5) % 18); R(g, x + 4, f - 42 + j * 6, l, 2, '#ffd45c'); R(g, x + 38, f - 42 + j * 6, 6, 2, '#2dd4d4'); } R(g, x + 22, f - 6, 4, 6, '#14201f');
      [[70, 0], [90, 1], [108, 2]].forEach(([d, k]) => { if (x + d + 16 < W - RS) man(g, x + d, f - 22, { pal: ORG[k], flip: true, blink: ((t * 2 + k * 3) | 0) % 8 === 0 }); }); if (x - 24 > 64) plant(g, x - 22, f); for (let i = 0; i < 3; i++) { R(g, x + 62 + i * 24, f - 10, 2, 10, '#c9a227'); if (i < 2) R(g, x + 64 + i * 24, f - 8, 22, 1, '#7a2041'); } floorLine(g, W, H, '#5f9c88');
    },
    insight(g, W, H, t) {
      const f = H - 4, x = W * .3, n = Math.max(3, Math.min(6, (W - x - 34) / 34 | 0)), open = acc[S.role]; for (let i = 0; i < n; i++) { const mx = x + i * 34, on = i % 4 < open; B(g, mx, f - 48, 30, 22, on ? '#0f2430' : '#33393b'); if (on) for (let b = 0; b < 8; b++) { const h = 4 + Math.abs(Math.sin(t * .8 + b * .7 + i * 2)) * 12; R(g, mx + 3 + b * 3, f - 28 - h, 2, h, ['#2dd4d4', '#ffd45c', '#ff8d6a', '#7ee0a5'][i % 4]); } else { B(g, mx + 12, f - 38, 8, 6, '#e8b71a'); R(g, mx + 14, f - 41, 4, 3, '#e8b71a'); } }
      const w = n * 34 - 4; B(g, x, f - 14, w, 5, '#4c5a6b'); for (let i = 0; i < w / 8; i++) R(g, x + 4 + i * 8, f - 13, 3, 1, (i + (t * 4 | 0)) % 5 ? '#8796a5' : '#46e08b'); R(g, x + 4, f - 9, 3, 9, '#2c3743'); R(g, x + w - 8, f - 9, 3, 9, '#2c3743'); floorLine(g, W, H, '#5f7c99');
    },
    3(g, W, H, t) { scenes[tab](g, W, H, t); },
    2(g, W, H, t) {
      const f = H - 4; let x = W * .28;['#0b7fb0', '#c8501f', '#4d7a2a'].forEach((c, k) => { if (x + 52 > W - RS) return; B(g, x, f - 38, 50, 38, '#f2ece2'); for (let i = 0; i < 8; i++) R(g, x + 1 + i * 6, f - 38, 6, 7, i % 2 ? '#fff' : c); B(g, x + 4, f - 26, 24, 18, dark() ? '#ffe9a6' : '#cfeef2'); B(g, x + 32, f - 26, 14, 26, c); R(g, x + 43, f - 14, 1, 2, '#fff'); if (k === 0) { g.strokeStyle = '#ff8d6a'; g.lineWidth = 3; g.beginPath(); g.arc(x + 16, f - 17, 5, 0, 7); g.stroke(); } if (k === 1) { B(g, x + 9, f - 18, 6, 10, '#8da3a2'); B(g, x + 16, f - 22, 7, 14, '#6f8685'); } if (k === 2) plant(g, x + 12, f - 9); x += 58; });
      const sx = ((t * 14) % (W + 60)) - 40; R(g, sx + 2, f - 4, 4, 4, '#14201f'); R(g, sx + 16, f - 4, 4, 4, '#14201f'); R(g, sx + 2, f - 9, 16, 4, '#c8501f'); R(g, sx + 17, f - 14, 2, 8, '#14201f'); B(g, sx - 2, f - 17, 9, 8, '#2c8a57'); floorLine(g, W, H, '#8c8277');
    },
    1(g, W, H, t) {
      const f = H - 4, x = W * .32; [0, 62].forEach((o, k) => { B(g, x + o, f - 16, 44, 3, '#eef4f3'); R(g, x + o + 3, f - 13, 2, 13, '#14201f'); R(g, x + o + 39, f - 13, 2, 13, '#14201f'); B(g, x + o + 12, f - 30, 20, 13, '#0f1c22'); for (let i = 0; i < 4; i++) R(g, x + o + 14, f - 28 + i * 3, 4 + ((i * 7 + (t * 4 | 0) + k * 3) % 12), 1, k ? '#7ee0a5' : '#2dd4d4'); });
      man(g, x + 112, f - 22, { pal: ALV, flip: true, blink: (t * 2 | 0) % 8 === 0, leg: 'idle' }); const b = x + 138; if (b + 46 < W - RS) { B(g, b, f - 46, 44, 26, '#14201f'); const l = ['#2dd4d4', '#fff'];['101010101', '010111110', '010010010', '010010101'].forEach(() => 0); const Y = [['#..#', '#..#', '.##.', '.#..', '.#..'], ['#', '#', '#', '#', '#'], ['.#.', '#.#', '###', '#.#', '#.#'], ['#.#', '##.', '#..', '##.', '#.#']]; let px = b + 6; Y.forEach((L, i) => { L.forEach((r, j) => [...r].forEach((c, m) => c === '#' && R(g, px + m * 2, f - 40 + j * 2.6, 2, 3, l[i > 1 ? 1 : 0]))); px += L[0].length * 2 + 3; }); R(g, b + 6, f - 25, 32, 1, '#ffd45c'); } floorLine(g, W, H, '#5aa7a8');
    },
    L(g, W, H, t) {
      const f = H - 4, x = W * .3; [[0, '#7a2041'], [34, '#007a7e']].forEach(([o, c]) => { B(g, x + o, f - 40, 28, 40, c); B(g, x + o + 4, f - 36, 20, 18, dark() ? '#26345a' : '#bfe6ee'); R(g, x + o + 22, f - 14, 2, 4, '#ffd45c'); });
      const d = x + 78; man(g, d + 14, f - 29, { pal: SATPAM, blink: (t * 2 | 0) % 7 === 0 }); B(g, d, f - 16, 46, 16, '#8a5a34'); R(g, d + 3, f - 13, 40, 1, '#b98a5e'); if (d + 74 < W - RS) plant(g, d + 60, f); if (found.size >= total && d + 110 < W - RS) R(g, d + 84, f - 1, 20, 1, '#ffd45c'); floorLine(g, W, H, '#9aa39a');
    }
  };

  /* ───────── kanvas strip, kucing, pintu ───────── */
  const found = new Set(), strips = {}, total = $$('.strip').length;
  const spot = { R: 70, 6: 70, 5: 22, 4: 72, 3: 70, 2: 70, 1: 22, L: 70, B: 40 };
  // Satu pintu per lantai, di ujung kanan koridor. Isinya kejutan kecil.
  const DOOR = {
    R: { label: 'Buka pintu tangga atap', col: '#9aa8a6', line: 'Burung dara lagi. Tiap pagi begini.' },
    6: { label: 'Buka lemari', col: '#8a5a34', line: 'Itu gelas kopi minggu ini. Jangan dihitung.' },
    5: { label: 'Buka panel listrik', col: '#c9a227', line: 'Sudah dibilang, jangan dibuka!' },
    4: { label: 'Buka gudang arsip', col: '#7f8f8d', line: 'Draf skripsi revisi ketujuh. Kenangan.' },
    3: { label: 'Intip ruang rapat', col: '#4a42b0', line: 'Rapat ini harusnya cukup lewat email.' },
    2: { label: 'Buka pintu ruko', col: '#c8501f', line: 'Kling! Mau pesan website juga?' },
    1: { label: 'Ketuk pintu YIAK', col: '#007a7e', line: 'Vito lagi deploy. Nanti dia balas WA Anda.' },
    L: { label: 'Buka pintu darurat', col: '#2c8a57', line: 'Pintu darurat? Ada tangga ke bawah...' }
  };
  function drawDoor(g, n, W, H, T, t) {
    const d = DOOR[n]; if (!d) return;
    const x = W - RS + 1, f = H - 4, top = f - 31, open = T < (d.until || 0), k = (T - (d.at || 0)) / 1000;
    B(g, x - 1, top, 19, 32, '#3a3330');
    if (n === 'L') { B(g, x + 2, top - 7, 13, 6, '#2c8a57'); R(g, x + 4, top - 5, 2, 2, '#fff'); R(g, x + 7, top - 5, 5, 2, '#fff'); }
    if (!open) { R(g, x + 1, top + 2, 15, 29, d.col); R(g, x + 3, top + 5, 11, 8, 'rgba(255,255,255,.2)'); R(g, x + 3, top + 16, 11, 11, 'rgba(0,0,0,.14)'); R(g, x + 12, top + 17, 2, 2, '#ffd45c'); return; }
    R(g, x + 1, top + 2, 15, 29, '#0d1416'); R(g, x + 15, top + 1, 3, 31, d.col);
    if (n === 'R') { const bx = x + 5 + k * 26, by = top + 14 - k * 18, w = (t * 10 | 0) % 2; R(g, bx, by, 5, 3, '#c9ced3'); R(g, bx + 4, by - 1, 2, 2, '#7f8b96'); R(g, bx + 1, by - 1 - w, 3, 1, '#eef1f3'); }
    if (n === '6') for (let i = 0; i < 8; i++) { const cx = x + 3 + (i % 3) * 4, cy = f - 4 - (i / 3 | 0) * 5; R(g, cx, cy, 3, 4, '#fff'); R(g, cx + 3, cy + 1, 1, 2, '#fff'); }
    if (n === '5') for (let i = 0; i < 7; i++) R(g, x + 2 + Math.random() * 12, top + 4 + Math.random() * 24, 1, 1, Math.random() < .5 ? '#ffd45c' : '#fff');
    if (n === '4') for (let i = 0; i < 7; i++) { R(g, x + 2 + (i % 2), f - 3 - i * 3, 12, 2, '#f4efe2'); R(g, x + 4, f - 3 - i * 3, 7, 1, '#c9c2b0'); }
    if (n === '3') { man(g, x + 1, f - 22, { pal: ORG[1], blink: (t * 2 | 0) % 6 === 0 }); }
    if (n === '2') { R(g, x + 7, top + 3, 3, 3, '#ffd45c'); man(g, x + 1, f - 22, { pal: ORG[3] }); }
    if (n === '1') man(g, x + 1, f - 22, { pal: ALV, blink: (t * 3 | 0) % 5 === 0 });
    if (n === 'L') for (let i = 0; i < 6; i++) R(g, x + 2 + i * 2, top + 6 + i * 4, 13 - i * 2, 2, '#4c5959');
  }
  function openDoor(n) {
    const d = DOOR[n], T = now(); d.at = T; d.until = T + 3800; say(n, d.line);
    if (n === '5') panicUntil = T + 2200;
    if (n === 'L') { unlockB(); setTimeout(() => ride(idx('B')), 1800); }
  }
  $$('.strip').forEach(el => {
    const n = el.dataset.scene, c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); el.prepend(c);
    const b = document.createElement('button'); b.className = 'cat'; b.type = 'button'; b.setAttribute('aria-label', 'Elus kucing'); b.style.left = `calc(${spot[n]}% - 28px)`; const cc = document.createElement('canvas'); cc.width = 14; cc.height = 11; b.append(cc); el.append(b);
    const cg = cc.getContext('2d'); catDraw(cg);
    b.onclick = () => { if (found.has(n)) return; found.add(n); b.classList.add('got'); $('#cats').textContent = `Kucing ${found.size}/${total}`; say(n, found.size === total ? 'Semua kucing ketemu. Satpam lega.' : ['Meong.', 'Itu si Oyen.', 'Eh, ketemu lagi.', 'Dia memang suka di situ.'][found.size % 4]); b.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-22px)' }, { transform: 'translateY(0)' }], { duration: 360, easing: 'steps(8)' }); };
    strips[n] = { el, c, g: c.getContext('2d'), cg, vis: false };
    if (DOOR[n]) { const db = document.createElement('button'); db.className = 'pdoor'; db.type = 'button'; db.setAttribute('aria-label', DOOR[n].label); db.onclick = () => openDoor(n); el.append(db); strips[n].db = db; }
    new IntersectionObserver(e => strips[n].vis = e[0].isIntersecting).observe(el);
  });
  $('#cats').textContent = `Kucing 0/${total}`;

  /* lantai rahasia: pencet bug */
  const bugs = [];
  scenes.B = (g, W, H, t) => {
    const f = H - 4; R(g, 0, 0, W, H, '#1a1f24'); R(g, 0, 5, W, 3, '#4c5a6b'); R(g, 0, 11, W, 2, '#7a2041');
    for (let x = W * .3; x < W - 30; x += 40) { B(g, x, f - 14, 16, 14, '#8a6a3a'); B(g, x + 3, f - 22, 12, 8, '#9a7a4a'); }
    const lx = W * .55 + Math.sin(t * 1.3) * 3; R(g, W * .55, 13, 1, 14, '#14201f'); R(g, lx - 2, 27, 5, 4, '#ffd45c');
    if (!bugs.length && W > 40) for (let i = 0; i < 6; i++) bugs.push({ x: W * .25 + Math.random() * W * .6, v: (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6), dead: false });
    bugs.forEach(b => {
      if (b.dead) { R(g, b.x - 1, f - 1, 8, 1, '#2c8a57'); R(g, b.x + 1, f - 2, 3, 1, '#2c8a57'); return; }
      b.x += b.v; if (b.x < W * .2 || b.x > W - 30) b.v *= -1;
      const s = (t * 8 | 0) % 2; R(g, b.x, f - 4, 6, 3, '#46e08b'); R(g, b.x + (b.v > 0 ? 5 : 0), f - 4, 1, 1, '#ff4d3d'); R(g, b.x + s, f - 1, 1, 1, '#14201f'); R(g, b.x + 2 + s, f - 1, 1, 1, '#14201f'); R(g, b.x + 4 + s, f - 1, 1, 1, '#14201f');
    });
    floorLine(g, W, H, '#46e08b');
  };
  strips.B.c.addEventListener('pointerdown', e => {
    const c = strips.B.c, r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * c.width, y = (e.clientY - r.top) / r.height * c.height;
    const hit = bugs.find(b => !b.dead && Math.abs(b.x + 3 - x) < 7 && Math.abs(c.height - 7 - y) < 9); if (!hit) return;
    hit.dead = true; const left = bugs.filter(b => !b.dead).length;
    $('#bugSay').textContent = left ? `Bug tersisa ${left}.` : 'Bersih. Begitulah 450+ tiket diselesaikan, satu per satu.';
    say('B', left ? ['Terakhir!', 'Tinggal dua.', 'Cepat juga.', 'Satu lagi.', 'Kena!'][left - 1] : 'Bersih. Bisa pulang tepat waktu.');
  });

  let PX = 4, RS = 24;   // RS: ruang kosong di ujung kanan koridor untuk pintu, di luar panel lift
  function sizeAll() {
    PX = +getComputedStyle(root).getPropertyValue('--px') || 4;
    const pn = $('#panel'); RS = 24 + (pn.offsetWidth ? Math.ceil((pn.offsetWidth + 18) / PX) : 0);
    Object.values(strips).forEach(s => {
      const w = Math.ceil(s.el.clientWidth / PX), h = Math.ceil(s.el.clientHeight / PX); if (w && (s.c.width !== w || s.c.height !== h)) { s.c.width = w; s.c.height = h; }
      if (s.db && s.c.width) { const W = s.c.width, H = s.c.height, sx = s.el.clientWidth / W, sy = s.el.clientHeight / H, ex = s.el.dataset.scene === 'L' ? 7 : 0; Object.assign(s.db.style, { left: (W - RS) * sx + 'px', top: (H - 35 - ex) * sy + 'px', width: 19 * sx + 'px', height: (32 + ex) * sy + 'px' }); }
    });
    drawSky();
  }

  /* ───────── langit ───────── */
  const sky = $('#sky');
  function drawSky() {
    const w = Math.ceil(sky.clientWidth / 4), h = Math.ceil(sky.clientHeight / 4); if (!w) return; if (sky.width !== w || sky.height !== h) { sky.width = w; sky.height = h; }
    const g = sky.getContext('2d'), cs = getComputedStyle(root), c1 = cs.getPropertyValue('--city').trim(), c2 = cs.getPropertyValue('--city2').trim(); g.clearRect(0, 0, w, h);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    if (dark()) { for (let i = 0; i < 90; i++) R(g, rnd() * w, rnd() * h * .55, 1, 1, rnd() > .6 ? '#ffffff' : '#8ea4c8'); g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(w - 56, 34, 11, 0, 7); g.fill(); g.fillStyle = cs.getPropertyValue('--sky1'); g.beginPath(); g.arc(w - 51, 31, 10, 0, 7); g.fill(); }
    else { g.fillStyle = '#fff6c9'; g.beginPath(); g.arc(w - 58, 36, 13, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { const x = rnd() * w, y = 20 + rnd() * h * .26; R(g, x, y, 30, 4, '#ffffffb0'); R(g, x + 6, y - 4, 16, 4, '#ffffffb0'); } }
    [[c2, .30, 14], [c1, .2, 10]].forEach(([c, k, mn]) => { for (let x = -4; x < w;) { const bw = mn + rnd() * 16 | 0, bh = h * k * (.35 + rnd() * .75) | 0; R(g, x, h - bh, bw, bh, c); if (rnd() > .7) R(g, x + bw / 2, h - bh - 8, 1, 8, c); if (dark()) for (let yy = h - bh + 4; yy < h - 2; yy += 5) for (let xx = x + 2; xx < x + bw - 2; xx += 4) if (rnd() > .62) R(g, xx, yy, 1, 2, '#ffdf8a'); x += bw + (rnd() * 4 | 0); } });
  }

  /* ───────── panel lift ───────── */
  const now = () => performance.now();
  const seen = new Set(['R']);
  let items = [], active = null, presses = [], panicUntil = 0;
  const idx = id => items.findIndex(i => i.id === id);
  function build() {
    items = $$('.floor').filter(f => !f.hidden).map(f => ({ id: f.id, n: f.dataset.n, name: f.dataset.name, el: f }));
    $('#panel').innerHTML = items.map(i => `<a href="#${i.id}" data-n="${i.n}" class="${seen.has(i.n) ? 'seen' : ''}">${i.n}<span>${i.name}</span></a>`).join('') + '<button class="bell" type="button" aria-label="Bel darurat">BEL</button>';
    $('#mobNav').innerHTML = items.map(i => `<a href="#${i.id}"><b>${i.n}</b>${i.name}</a>`).join('');
    if (active) $$('#panel a').forEach(x => x.classList.toggle('on', x.dataset.n === active.n));
  }
  function unlockB() { const fb = $('#B'); if (!fb.hidden) return; fb.hidden = false; build(); requestAnimationFrame(sizeAll); }
  build();
  const menu = open => { $('#mobNav').hidden = !open; $('#mobBtn').setAttribute('aria-expanded', open); };
  $('#mobBtn').onclick = () => menu($('#mobNav').hidden);
  $('#mobNav').onclick = () => menu(false);
  $('#panel').onclick = e => { const t = now(); presses = presses.filter(p => t - p < 2600).concat(t); if (presses.length > 4 || e.target.closest('.bell')) { panicUntil = t + 2600; if (active) say(active.n, e.target.closest('.bell') ? 'Siapa yang pencet bel?!' : 'Pelan-pelan, Pak, liftnya pusing!'); } };

  /* ───────── lift terarah: scroll hanya di dalam lantai, pindah lantai lewat lift ───────── */
  const BAR = 60, CEIL = 14, led = $('#led'), call = $('#call'), upBtn = $('#upBtn'), downBtn = $('#downBtn');
  const lifting = () => root.classList.contains('lift') && !document.body.classList.contains('stairs-on');
  const docTop = el => el.getBoundingClientRect().top + scrollY;
  const topOf = i => i <= 0 ? 0 : Math.round(docTop(items[i].el) - BAR - CEIL);
  const endOf = i => Math.max(topOf(i), Math.round(docTop(items[i].el) + items[i].el.offsetHeight - innerHeight + call.offsetHeight + 22));
  let at = 0, want = 0, lastSet = -1, mode = 'idle', target = 0, modeT = 0, from = 0, to = 0, dur = 0, arrive = 0, coolT = 0;
  let push = 0, pushDir = 0, pushT = 0, fling = 0;
  const clampW = v => Math.min(endOf(at), Math.max(topOf(at), v));
  const floorAt = y => { let k = 0; items.forEach((it, i) => { if (docTop(it.el) <= y + innerHeight * .5) k = i; }); return k; };
  function nudge(dy, gain = 1) {
    if (mode !== 'idle' || !dy) return;
    const atEdge = dy > 0 ? want >= endOf(at) - 1 : want <= topOf(at) + 1;
    if (!atEdge) { push = 0; want = clampW(want + dy); return; }
    if (now() - coolT < 700) return;
    const d = Math.sign(dy); if (d !== pushDir) { pushDir = d; push = 0; }
    push += Math.abs(dy) * gain; pushT = now();
    if (push > 420) { push = 0; ride(at + d); }
  }
  function ride(j) {
    if (!lifting()) { const el = items[j] && items[j].el; if (el) scrollTo({ top: docTop(el) - BAR, behavior: 'smooth' }); return; }
    if (mode !== 'idle' || j < 0 || j >= items.length || j === at) return;
    target = j; mode = 'board'; modeT = now(); push = 0; fling = 0; menu(false);
    if (ch.out) ch.tx = offLeft(ch.floor) - 12;
  }
  addEventListener('wheel', e => { if (!lifting() || e.ctrlKey || dlg.open) return; e.preventDefault(); nudge(e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1)); }, { passive: false });
  let ty = null, tt = 0, tv = 0;
  addEventListener('touchstart', e => { ty = lifting() && e.touches.length === 1 && !e.target.closest('#mobNav') ? e.touches[0].clientY : null; tt = now(); tv = 0; fling = 0; }, { passive: true });
  addEventListener('touchmove', e => { if (ty === null || dlg.open) return; e.preventDefault(); const y = e.touches[0].clientY, dy = ty - y, T = now(); tv = dy / Math.max(8, T - tt); ty = y; tt = T; nudge(dy, 2.6); }, { passive: false });
  addEventListener('touchend', () => { if (ty !== null && Math.abs(tv) > .25) fling = tv * 16; ty = null; }, { passive: true });
  addEventListener('keydown', e => {
    if (!lifting() || dlg.open || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (document.activeElement || {}).tagName; if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const k = e.key, vh = innerHeight * .8;
    if (k === ' ' && (tag === 'BUTTON' || tag === 'A')) return;
    const dy = { ArrowDown: 70, ArrowUp: -70, PageDown: vh, PageUp: -vh, ' ': e.shiftKey ? -vh : vh }[k];
    if (k === 'Home' || k === 'End') { e.preventDefault(); ride(k === 'Home' ? 0 : idx('L')); return; }
    if (!dy) return; e.preventDefault();
    const atEdge = dy > 0 ? want >= endOf(at) - 1 : want <= topOf(at) + 1;
    if (atEdge) ride(at + Math.sign(dy)); else want = clampW(want + dy);
  });
  upBtn.onclick = () => ride(at - 1); downBtn.onclick = () => ride(at + 1);
  const go = id => { const el = document.getElementById(id); if (el) scrollTo({ top: docTop(el) - BAR, behavior: reduced ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => { const l = e.target.closest('a[href^="#"]'); if (!l || l.getAttribute('href').length < 2) return; e.preventDefault(); const id = l.getAttribute('href').slice(1); lifting() ? ride(idx(id)) : go(id); });
  function ting() { const el = $('#ting'); el.style.top = Math.max(BAR + 6, carY - car.offsetHeight - 40) + 'px'; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
  let callKey = '';
  function updateCall(atEnd) {
    const i = items[at], up = items[at - 1], dn = items[at + 1], idle = mode === 'idle', key = [at, atEnd, idle, items.length].join('|'); if (key === callKey) return; callKey = key;
    upBtn.disabled = !up || !idle; downBtn.disabled = !dn || !idle;
    $('#upT').textContent = up ? `${up.n} ${up.name}` : '-'; $('#downT').textContent = dn ? `${dn.n} ${dn.name}` : 'Sudah di bawah';
    downBtn.classList.toggle('ready', !!(atEnd && idle && dn));
    $('#nowT').textContent = idle ? `${i.n} ${i.name}` : 'Lift bergerak';
    $('#nowHint').textContent = !idle ? 'Tunggu sebentar' : at === 0 && atEnd !== true ? ('ontouchstart' in window ? 'Geser layar untuk mulai' : 'Scroll ke bawah untuk mulai') : atEnd && dn ? ('ontouchstart' in window ? 'Geser terus untuk turun' : 'Scroll terus untuk turun') : 'Anda di';
    $('#mobBtn').textContent = i.n;
  }

  /* ───────── Yudis dan lift ───────── */
  const lines = { R: 'Pemandangan bagus, ya? Turun, yuk.', 6: 'Meja saya. Berantakannya di laci.', 5: 'Jangan cabut kabel yang itu.', 4: 'Laci paling atas, yang paling baru.', 3: 'Empat pintu, semuanya bisa dicoba.', 2: 'Yang ini toko sungguhan.', 1: 'Itu Alvito. Yang bajunya teal.', L: 'Pintu kiri atau kanan?', B: 'Gelap. Awas, banyak bug.' };
  let bubble = null, bubbleT = 0, pend = null;
  function say(n, text) { pend = { n, text }; }
  function showBubble(n, text) { if (bubble) bubble.remove(); const s = strips[n]; if (!s) return; bubble = document.createElement('div'); bubble.className = 'bubble'; bubble.textContent = text; s.el.append(bubble); bubbleT = now() + 4200; place(); }
  const ch = { out: false, x: -16, tx: 24, floor: 'R', idle: now(), said: {} };
  const place = () => { if (bubble) bubble.style.left = Math.max(6, ch.x * PX + (bubble.parentNode.dataset.scene === 'R' ? 70 : 8)) + 'px'; };
  const car = $('#car'), box = $('#box'), carG = $('#carC').getContext('2d');
  let carY = innerHeight, lastScroll = now();
  addEventListener('scroll', () => {
    lastScroll = now(); ch.idle = now();
    if (!lifting() || mode !== 'idle' || Math.abs(scrollY - lastSet) <= 4) return;
    want = scrollY; const k = floorAt(scrollY); if (k !== at) { at = k; push = 0; }   // scroll dari luar: cari di halaman, tombol Tab
  }, { passive: true });
  ['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => ch.idle = now(), { passive: true }));
  const offLeft = n => n === 'R' ? Math.ceil(parseInt(getComputedStyle(root).getPropertyValue('--shaft')) / PX) : 0;
  let frame = 0, lastDraw = 0;
  function tick(T) {
    requestAnimationFrame(tick);
    if (document.body.classList.contains('stairs-on')) return;
    const vh = innerHeight, lift = lifting();

    // gerak halaman
    if (lift && mode === 'idle') {
      if (fling) { want = clampW(want + fling); fling *= .92; if (Math.abs(fling) < .5) fling = 0; }
      const d = want - scrollY; if (Math.abs(d) > .5) { const y = Math.abs(d) < 1.5 ? want : scrollY + d * (reduced ? 1 : .2); lastSet = Math.round(y); scrollTo(0, y); }
      if (push && T - pushT > 380) push = Math.max(0, push - 26);
    }
    if (mode === 'board') { if (!ch.out || Math.abs(ch.x - ch.tx) <= 1 || T - modeT > 900) { leave(); box.className = 'box shut'; mode = 'close'; modeT = T; } }
    else if (mode === 'close' && T - modeT > (reduced ? 0 : 420)) {
      mode = 'ride'; modeT = T; from = scrollY; to = topOf(target); dur = reduced ? 1 : Math.min(2800, 800 + 380 * Math.abs(target - at));
      arrive = strips[items[target].n].el.getBoundingClientRect().bottom + scrollY - to - PX * 3;
      led.classList.add('go'); led.classList.toggle('up', target < at);
    } else if (mode === 'ride') {
      const p = Math.min(1, (T - modeT) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, y = from + (to - from) * e;
      lastSet = Math.round(y); scrollTo(0, y); lastScroll = T;
      if (p >= 1) { mode = 'idle'; at = target; want = to; coolT = T; led.classList.remove('go', 'up'); seen.add(items[at].n); $$('#panel a').forEach(x => x.classList.toggle('seen', seen.has(x.dataset.n))); setTimeout(ting, 60); }
    }
    downBtn.style.setProperty('--p', pushDir > 0 ? Math.min(1, push / 420) : 0);

    // lantai yang tampil di LED: saat lift jalan ikut lantai yang dilewati
    let pass = items[0]; for (const i of items) { if (i.el.getBoundingClientRect().top <= vh * .5) pass = i; }
    const a = !lift ? pass : mode === 'ride' ? pass : items[at];
    if (a !== active) { active = a; if (mode !== 'ride') leave(); led.textContent = `${a.n} ${a.name.toUpperCase()}`; $$('#panel a').forEach(x => x.classList.toggle('on', x.dataset.n === a.n)); }
    if (lift) updateCall(want >= endOf(at) - 2);

    const sr = strips[(mode === 'idle' || !lift ? a : items[at]).n].el.getBoundingClientRect(), stripTarget = sr.bottom - PX * 3;
    const min = BAR + car.offsetHeight + 6, goal = lift && (mode === 'ride' || mode === 'close') ? arrive || stripTarget : Math.min(vh - 4, Math.max(min, stripTarget));
    const moving = T - lastScroll < 260 || mode !== 'idle';
    carY += (goal - carY) * (reduced ? 1 : mode === 'ride' ? .25 : moving ? .3 : .16); if (Math.abs(goal - carY) < .6) carY = goal;
    car.style.transform = `translateY(${carY - car.offsetHeight}px)`;
    const atFloor = Math.abs(carY - stripTarget) < 2 && !moving;
    if (mode === 'idle' && !atFloor && ch.out) leave();
    if (mode === 'idle' && atFloor && !ch.out && T - coolT > 200) { ch.out = true; ch.floor = a.n; ch.x = offLeft(a.n) - 10; ch.tx = offLeft(a.n) + (PX === 3 ? 6 : 12); box.className = 'box open'; }

    if (T - lastDraw < 83) return; lastDraw = T; frame++; const t = T / 1000;
    if (ch.out) {
      const dx = ch.tx - ch.x, sp = mode === 'board' ? 7 : 2;
      if (Math.abs(dx) > 1) ch.x += Math.sign(dx) * Math.min(sp, Math.abs(dx));
      else if (mode === 'idle' && !ch.said[a.n]) { ch.said[a.n] = 1; const hr = wib().getHours(); showBubble(a.n, a.n === '6' && (hr < 5 || hr > 22) ? 'Lembur lagi. Kopi saya habis.' : lines[a.n]); }
      else if (mode === 'idle' && !reduced && frame % 60 === 0 && Math.random() < .55 && T - ch.idle < 14000) ch.tx = offLeft(a.n) + 6 + Math.random() * (PX === 3 ? 12 : 34);
    }
    if (pend) { if (pend.n === active.n) showBubble(pend.n, pend.text); pend = null; }
    if (bubble && T > bubbleT) { bubble.remove(); bubble = null; } place();
    for (const n in strips) {
      const s = strips[n]; if (!s.vis || !s.c.width) continue; const g = s.g, W = s.c.width, H = s.c.height; g.clearRect(0, 0, W, H); scenes[n](g, W, H, reduced ? 0 : t);
      drawDoor(g, n, W, H, T, reduced ? 0 : t);
      if (frame % 6 === 0 && !reduced) catDraw(s.cg, Math.random() < .3);
      if (ch.out && ch.floor === n) {
        const walk = Math.abs(ch.tx - ch.x) > 1, sleep = T - ch.idle > 15000 && !walk, panic = T < panicUntil;
        man(g, ch.x | 0, H - 4 - 22 + (panic && frame % 2 ? -1 : 0), { leg: walk ? (frame % 4 < 2 ? 'a' : 'b') : 'idle', flip: ch.tx < ch.x, blink: sleep || frame % 34 < 2, panic, cup: n === '5' && !walk });
        if (sleep) { const z = frame / 5 | 0; [0, 1, 2].forEach(i => { const k = (z + i * 2) % 6; R(g, ch.x + 13 + k, H - 28 - k * 2, 3, 1, '#14201f'); R(g, ch.x + 14 + k, H - 27 - k * 2, 1, 1, '#14201f'); R(g, ch.x + 13 + k, H - 26 - k * 2, 3, 1, '#14201f'); }); }
      }
    }
    carG.clearRect(0, 0, 14, 22); if (!ch.out) man(carG, 0, 0, { blink: frame % 34 < 2, panic: T < panicUntil });
  }
  function leave() { ch.out = false; if (mode === 'idle') box.className = 'box half'; if (bubble) { bubble.remove(); bubble = null; } }

  /* mulai */
  const h = wib().getHours(), q = new URLSearchParams(location.search);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  root.classList.add('lift'); scrollTo(0, 0);
  setTheme(q.has('malam') || (!q.has('siang') && (h < 6 || h >= 18)));
  $('#theme').onclick = () => setTheme(!dark());
  addEventListener('resize', () => { sizeAll(); if (lifting() && mode === 'idle') want = clampW(scrollY); });
  sizeAll(); document.fonts && document.fonts.ready.then(sizeAll);
  if (q.has('tangga')) stairs(true);
  requestAnimationFrame(tick);
