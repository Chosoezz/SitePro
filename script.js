// Dados fictícios. Revise todo o conteúdo antes de publicar.
const empresa = {
  nome: 'VoltPro',
  demonstracao: true,
  whatsapp: '', // Com DDI e DDD, somente números
  segment: 'Elétrica residencial e comercial',
  headline: 'Serviços elétricos',
  accent: 'de confiança.',
  summary: 'Instalações, manutenção e reparos elétricos com segurança e precisão para sua casa ou empresa.',
  about: 'A VoltPro atende residências e pequenos negócios, da troca de uma tomada à renovação da infraestrutura elétrica. Planejamos cada serviço junto com você, considerando o uso de cada ambiente.',
  diferenciais: ['Orçamento detalhado por etapa', 'Explicações claras sobre cada reparo', 'Cuidado com a organização do ambiente'],
  servicos: [
    ['plug', 'Instalações elétricas', 'Novos circuitos, tomadas e pontos de energia para obras e reformas.'],
    ['tool', 'Manutenção e reparos', 'Diagnóstico de falhas, revisão da fiação e correção de problemas elétricos.'],
    ['light', 'Iluminação', 'Instalação de luminárias, spots e fitas de LED em áreas internas e externas.'],
    ['panel', 'Quadros elétricos', 'Montagem e modernização de quadros de distribuição e disjuntores.']
  ],
  galeria: [
    ['quadro.webp', 'Quadro de distribuição'],
    ['sala.webp', 'Iluminação de interiores'],
    ['fachada.webp', 'Iluminação de fachada']
  ]
};

const select = selector => document.querySelector(selector);
const form = select('form');
const service = form.elements.servico;
const statusText = select('output');
document.title = empresa.nome + ' | ' + empresa.segment;
select('meta[name="description"]').content = empresa.summary;
document.querySelectorAll('[data-name]').forEach(el => el.textContent = empresa.nome);
document.querySelectorAll('[data-demo]').forEach(el => el.hidden = !empresa.demonstracao);
for (const key of ['segment','headline','accent','summary','about']) {
  select('#' + key).textContent = empresa[key];
}

function add(parent, tag, text = '') {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

empresa.diferenciais.forEach(item => add(select('#benefits'), 'li', item));
for (const [icon, title, description] of empresa.servicos) {
  const card = add(select('#cards'), 'a');
  card.href = '#contato';
  card.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>';
  card.querySelector('use').setAttribute('href', '#' + icon);
  add(card, 'h3', title);
  add(card, 'p', description);
  add(service, 'option', title);
  card.onclick = () => {
    service.value = title;
    statusText.textContent = '';
  };
}
add(service, 'option', 'Outro serviço');
for (const [file, caption] of empresa.galeria) {
  const figure = add(select('#gallery'), 'figure');
  const img = add(figure, 'img');
  img.loading = 'lazy';
  img.alt = '';
  img.src = file;
  add(figure, 'figcaption', caption);
}

const toggle = select('#toggle');
const nav = select('#nav');
function menu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
const links = [...nav.children];
function highlight() {
  const current = links.filter(link => select(link.hash).getBoundingClientRect().top <= 110).pop();
  links.forEach(link => {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();

const wa = select('#whatsapp');
if (!empresa.demonstracao && /^[1-9]\d{9,14}$/.test(empresa.whatsapp)) {
  wa.href = 'https://wa.me/' + empresa.whatsapp;
  wa.setAttribute('aria-label', 'Conversar pelo WhatsApp');
} else {
  wa.title = 'WhatsApp em demonstração';
  wa.onclick = () => {
    select('#hint').textContent = 'WhatsApp sem número configurado. Simule o orçamento com dados fictícios. Nada será enviado.';
  };
}

const phone = form.elements.telefone;
form.oninput = () => {
  statusText.textContent = '';
  phone.setCustomValidity('');
};
form.onsubmit = event => {
  event.preventDefault();
  if (!/^\d{10,11}$/.test(phone.value.replace(/[ ()-]/g, ''))) {
    phone.setCustomValidity('Digite 10 ou 11 dígitos, incluindo o DDD.');
    phone.reportValidity();
    return;
  }
  statusText.textContent = 'Simulação concluída para “' + service.value + '”. Nenhuma solicitação foi enviada.';
};
select('form button').disabled = false;
