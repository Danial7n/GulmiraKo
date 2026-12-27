const page = document.body.dataset.page;
const link = (href, id, t) => `<a href="${href}" ${page===id?'aria-current="page"':''}>${t}</a>`;
const paras = a => a.map(p => `<p>${p}</p>`).join('');
const main = document.querySelector('main');
document.querySelector('header').innerHTML = `<b>${SITE.name}</b><nav>${link('index.html','home','Главная')}${link('catalog.html','catalog','Каталог')}${link('about.html','about','Обо мне')}</nav>`;
document.querySelector('footer').innerHTML = `<a href="${SITE.instagram}" target="_blank" rel="noopener"><u>Instagram</u></a> · ${SITE.city}`;
if (page === 'catalog') {
  main.innerHTML = `<h1>Каталог</h1><div class="filters"></div><div class="grid"></div><dialog></dialog>`;
  const modal = main.querySelector('dialog');
  modal.onclick = e => { if (e.target === modal || e.target.closest('.close')) modal.close(); };
  const open = i => {
    modal.innerHTML = `<div class="detail"><img src="${i.image}" alt="${i.name}"><div><h2>${i.name}</h2><p>${i.info}</p><p>${i.details || ''}</p><p><b>${i.price}</b></p><button class="close">Закрыть</button></div></div>`;
    modal.showModal();
  };
  const box = main.querySelector('.filters');
  const show = cat => {
    const grid = main.querySelector('.grid');
    grid.innerHTML = '';
    SITE.items.filter(i => cat==='Все' || i.category===cat).forEach((i, n) => {
      const card = document.createElement('article');
      card.tabIndex = 0;
      card.style.animationDelay = n * 0.08 + 's';
      card.innerHTML = `<img src="${i.image}" alt="${i.name}"><h3>${i.name}</h3><p>${i.info}</p><p><b>${i.price}</b></p>`;
      card.onclick = () => open(i);
      card.onkeydown = e => { if (e.key === 'Enter') open(i); };
      grid.append(card);
    });
    box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent===cat));
  };
  ['Все', ...new Set(SITE.items.map(i => i.category))].forEach(c => {
    const b = document.createElement('button'); b.textContent = c; b.onclick = () => show(c); box.append(b);
  });
  show('Все');
} else {
  const d = SITE[page];
  main.innerHTML = `<section class="hero"><div><h1>${d.title}</h1><p class="lead">${d.lead}</p><a class="btn" href="catalog.html">Смотреть каталог</a></div><img class="arch" src="${d.photo}" alt="Фото"></section><section class="story"><h2>${page==='home'?'История':'Биография'}</h2><br>${paras(d.story)}</section>`;
}
