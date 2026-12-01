document.addEventListener('DOMContentLoaded', () => {
  // Ano no rodapé
  document.getElementById('ano').textContent = new Date().getFullYear();

  // Menu no celular
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  btn.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto);
  });
  menu.addEventListener('click', e => {
    if (e.target.tagName === 'A') { menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', false); }
  });

  // Filtro das atividades
  const filtros = document.querySelectorAll('.filtros button');
  const itens = document.querySelectorAll('.lista li');
  filtros.forEach(b => b.addEventListener('click', () => {
    filtros.forEach(x => x.classList.toggle('on', x === b));
    itens.forEach(li => { li.hidden = b.dataset.f !== 'todas' && li.dataset.t !== b.dataset.f; });
  }));

  // Link ativo no menu conforme a rolagem
  const links = [...menu.querySelectorAll('a')];
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('ativo', a.hash === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach(s => obs.observe(s));

  // Cartão JSON do início (digitado uma vez ao carregar)
  const linhas = [
    '{',
    '  <span class="k">"nome"</span>: <span class="s">"Mateus Moreira da Silva"</span>,',
    '  <span class="k">"curso"</span>: <span class="s">"Técnico em Informática"</span>,',
    '  <span class="k">"instituicao"</span>: <span class="s">"IFMS Nova Andradina"</span>,',
    '  <span class="k">"linguagem"</span>: <span class="s">"JavaScript"</span>,',
    '  <span class="k">"foco"</span>: <span class="s">"APIs"</span>,',
    '  <span class="k">"fecinova2026"</span>: <span class="s">"4º lugar"</span>',
    '}'
  ];
  const alvo = document.getElementById('json');
  const pre = alvo.parentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    alvo.innerHTML = linhas.join('\n'); pre.classList.add('fim'); return;
  }
  let i = 0;
  const passo = () => {
    alvo.innerHTML = linhas.slice(0, ++i).join('\n');
    if (i < linhas.length) setTimeout(passo, 260); else pre.classList.add('fim');
  };
  passo();
});
