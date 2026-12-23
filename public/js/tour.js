{
  const vids = ['1xtYclXKA9LL5aNB-yWwRF0lA9DerBRIz','1-WMxuA9EuwwIsfARv3sO4jexwnVDn6ew','1g6bOHUhSIhlm7vztQyA1gDc5F4KPtPq5','1jVwkDBB3MKLQdozMi7PeNjvp9joeUl1t','1jOWvwB_ELD4Ru-hvkO_4bOWfoZo8MKcd','1Ph8bRZCSiblWbhbDVcUEe-dgOwEkUuli'];
  document.getElementById('vids').innerHTML = vids.map((v, i) =>
    `<a href="https://drive.google.com/file/d/${v}/view" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="rgba(255,255,255,.2)"/><path d="M10 8l6 4-6 4z" fill="#fff"/></svg>Video ${i + 1}</a>`).join('');

  const S = {1:[960,757],2:[1046,1280],3:[854,1280],4:[960,772],5:[1280,854],6:[1280,960],7:[1280,854],8:[1280,854],9:[854,1280],10:[1280,842],11:[1280,854],12:[854,1280],13:[1280,854],14:[1280,854],15:[1280,854],16:[1280,853]};
  const chaps = [
    ['Giữa rừng hoa', [15, 9, 4, 6, 7]],
    ['Cầu gỗ và nắng sớm', [5, 3, 13, 12, 14, 8]],
    ['Mù Cang Chải từ trên cao', [1, 2, 16, 10, 11]]
  ];
  const all = chaps.flatMap(c => c[1]);
  let k = 0;
  document.getElementById('chaps').innerHTML = chaps.map(([t, ids]) =>
    `<div class="chap"><h3>${t}</h3><div class="jg">` +
    ids.map(i => { const [w, h] = S[i]; return `<button data-k="${k++}" style="--r:${(w / h).toFixed(4)}" aria-label="Xem ảnh lớn"><img src="/images/tour/img/${i}.jpg" width="${w}" height="${h}" loading="lazy" alt="Ảnh mùa hoa Tớ Dày: ${t}"></button>`; }).join('') +
    `</div></div>`).join('');

  const lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg'), lbc = document.getElementById('lbc');
  let cur = 0, last = null, sx = null;
  const show = n => { cur = (n + all.length) % all.length; lbimg.src = `/images/tour/img/${all[cur]}.jpg`; lbc.textContent = `${cur + 1} / ${all.length}`; };
  const open = n => { last = document.activeElement; show(n); lb.classList.add('on'); document.getElementById('lbx').focus(); };
  const close = () => { lb.classList.remove('on'); last && last.focus(); };
  document.getElementById('chaps').addEventListener('click', e => { const b = e.target.closest('button'); if (b) open(+b.dataset.k); });
  document.getElementById('lbx').addEventListener('click', close);
  document.getElementById('lbp').addEventListener('click', () => show(cur - 1));
  document.getElementById('lbn').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (sx === null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) show(cur + (d < 0 ? 1 : -1)); sx = null; });

  const days = [
    { n: 1, t: 'Hà Nội – Mù Cang Chải', s: [
      ['05h00', 'Đón khách tại 483 Âu Cơ, Hà Nội.'],
      ['06h30', 'Ăn sáng trên đường di chuyển.'],
      ['11h30', 'Ăn trưa tại Tú Lệ.'],
      ['13h30', 'Đến Mù Cang Chải, bắt đầu chụp ảnh và quay flycam tại các điểm hoa.', 1],
      ['19h00', 'Ăn tối, nhận phòng và nghỉ ngơi.']]},
    { n: 2, t: 'Săn hoa Tớ Dày – Hà Nội', s: [
      ['05h30', 'Ăn sáng.'],
      ['06h30', 'Tiếp tục chụp ảnh và quay flycam tại các điểm hoa đẹp nhất theo tình hình hoa thực tế.', 1],
      ['11h30', 'Kết thúc buổi chụp, nghỉ ngơi.'],
      ['12h00', 'Ăn trưa tại Tú Lệ.'],
      ['13h30', 'Khởi hành về Hà Nội.'],
      ['21h00', 'Về đến 483 Âu Cơ, kết thúc hành trình (giờ về dự kiến).']]}
  ];
  document.getElementById('days').innerHTML = days.map(d =>
    `<article class="day"><header><span>Ngày ${d.n}</span><b>${d.t}</b></header>` +
    d.s.map(([t, x, h]) => `<div class="step${h ? ' hl' : ''}"><time>${t}</time><span>${x}</span></div>`).join('') +
    `</article>`).join('');
}
