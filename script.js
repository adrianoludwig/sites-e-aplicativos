{
const $ = id => document.getElementById(id);
const ico = (n, c = 'i') => `<svg class="${c}" aria-hidden="true"><use href="#${n}"/></svg>`;
document.querySelectorAll('[data-marca]').forEach(e => e.textContent = SITE.nome);
document.title = `${SITE.nome}, sites e aplicativos`;

// Painel do computador e do celular
const itens = [['Vendas', 'carrinho'], ['Estoque', 'prancheta'], ['Clientes', 'suporte'], ['Financeiro', 'barras'], ['Relatórios', 'camadas']];
const li = ([n, i]) => `<li>${ico(i)}${n}</li>`;
$('menu-painel').innerHTML = li(['Dashboard', 'monitor']) + itens.map(li).join('');
$('menu-cel').innerHTML = itens.filter(x => x[0] !== 'Clientes').map(li).join('');

// Código nos monitores
const cores = ['#b84dff', '#5fd0ff', '#ff8ad8', '#8f86c9', '#7df0b0'];
let l = '';
for (let i = 0; i < 17; i++) {
  const r = 8 + i % 4 * 9, w = 34 + i * 37 % 70, y = 40 + i * 10;
  l += `<path stroke="${cores[i % 5]}" stroke-width="3" d="M${142 + r} ${y}h${w * .35}m6 0h${w * .6}"/>`;
  if (i < 14) l += `<path stroke="${cores[(i + 2) % 5]}" stroke-width="3" d="M${374 + r} ${68 + i * 10}h${w * .5}m6 0h${w * .4}"/>`;
}
$('linhas').innerHTML = l;

// Serviços
const servicos = [
  ['Criação de Sites', 'laptop', 'Sites modernos, rápidos e responsivos para valorizar sua marca.'],
  ['Lojas Virtuais', 'carrinho', 'E-commerces completos, seguros e prontos para vender mais.'],
  ['Sistemas de Gestão', 'camadas', 'Controle de vendas, estoque, financeiro e muito mais, em um só lugar.'],
  ['Aplicativos', 'fone', 'Desenvolvimento de apps personalizados para Android e iOS.']
];
const ramos = ['Restaurante', 'Loja', 'E-commerce', 'Empresa'];
$('cartoes').innerHTML = servicos.map(([n, i, t]) => `<button class="cartao" data-orc="${n}">${ico(i)}<h3>${n}</h3><p>${t}</p><span class="bola">${ico('seta')}</span></button>`).join('');
$('sub-servicos').innerHTML = servicos.map(s => `<button data-orc="${s[0]}">${s[0]}</button>`).join('');
$('sub-ramos').innerHTML = ramos.map(r => `<button data-orc="${r}">Para ${r === 'E-commerce' ? r : r.toLowerCase()}</button>`).join('');

// Modelos de projeto
const D = {
  prato: '<ellipse cx="50" cy="58" rx="48" ry="34" fill="#000" opacity=".4"/><ellipse cx="50" cy="52" rx="47" ry="34" fill="#e9e4da"/><ellipse cx="50" cy="50" rx="37" ry="25" fill="#7a3a12"/><g fill="#f0a23a"><circle cx="34" cy="46" r="9"/><circle cx="58" cy="38" r="9"/><circle cx="66" cy="56" r="10"/><circle cx="44" cy="61" r="9"/></g><g fill="#e4572e"><circle cx="48" cy="48" r="8"/><circle cx="74" cy="46" r="6"/><circle cx="26" cy="54" r="6"/></g><g fill="#63a83c"><path d="M36 34q12-8 16 4-12 6-16-4zM54 62q12-6 16 6-14 4-16-6zM22 44q4-10 12-4-2 10-12 4z"/></g>',
  polo: '<path d="M34 12 8 26l9 22 11-5v47h44V43l11 5 9-22-26-14q-16 12-32 0z" fill="COR"/><path d="M34 12q16 24 32 0l-5-3q-11 10-22 0z" fill="#fff" opacity=".35"/><path d="M50 24v22" stroke="#fff" opacity=".5" stroke-width="2"/>',
  tenis: '<path d="M6 66q2-28 10-32 12 12 26 2 14 20 44 26 10 4 8 14H6z" fill="#7a35e8"/><path d="M4 74h92q0 12-10 12H14q-10 0-10-12z" fill="#fff"/><path d="m44 42 8-6m-1 14 8-6m0 13 7-6" stroke="#fff" stroke-width="4"/>',
  saude: '<circle cx="50" cy="50" r="46" fill="#cdeef0"/><path d="M38 20h24v18h18v24H62v18H38V62H20V38h18z" fill="#118a94"/><path d="M62 20v18h18v24H62v18h-8V20z" fill="#0c6d76"/>',
  app: '<rect x="25" y="2" width="50" height="96" rx="9" fill="#12091f"/><rect x="29" y="8" width="42" height="84" rx="5" fill="#fff"/><path d="M29 8h42v22H29z" fill="#e4362e"/><g fill="#f1d6d0"><rect x="33" y="36" width="34" height="13" rx="3"/><rect x="33" y="53" width="34" height="13" rx="3"/></g><rect x="33" y="74" width="34" height="11" rx="5" fill="#e4362e"/>'
};
const fig = (n, c = '#23202c') => `<svg viewBox="0 0 100 100">${D[n].replace('COR', c)}</svg>`;
const site = (nome, t, botao, f, extra = '') => `<div class="bar">${nome}<i></i></div><div class="hero ${extra && 'baixo'}"><strong>${t}</strong><em>${botao}</em>${fig(f)}</div>${extra}`;
const roupas = `<div class="prod">${['#4a6a8c', '#17151d', '#6d2730', '#3c5a48'].map(c => fig('polo', c)).join('')}</div>`;
const barras = [40, 55, 38, 70, 62, 85, 58, 92, 76].map(h => `<i style="height:${h}%"></i>`).join('');
const projetos = [
  ['Restaurante', 'talher', '#7a3d14', '#1c0a06', '#fff', '#0006', '#f59a1c', '#1c0a06', site('Saboroso', 'Sabor na sua mesa', 'Ver cardápio', 'prato'), 'Criação de Sites', 'Restaurante'],
  ['Loja Virtual', 'carrinho', '#5a4a3a', '#1b1a20', '#fff', '#000', '#e8c65a', '#1b1a20', site('Alfaia', 'Nova Coleção', 'Comprar', 'polo', roupas), 'Lojas Virtuais', 'Loja'],
  ['Sistema de Gestão', 'camadas', '#2a2f6a', '#0f1430', '#dfe4ff', '#151b3d', '#fff', '#000', `<div class="bar">Painel<i></i></div><div class="dash"><div>Faturamento<strong>R$ 82.450</strong><div class="col">${barras}</div></div><div>Metas<svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="14" fill="none" stroke="#3a4380" stroke-width="6"/><circle cx="21" cy="21" r="14" fill="none" stroke="#a56bff" stroke-width="6" stroke-dasharray="63 88" transform="rotate(-90 21 21)"/><text x="21" y="24" font-size="8" font-weight="700" fill="#fff" text-anchor="middle">72%</text></svg></div></div>`, 'Sistemas de Gestão', 'Empresa'],
  ['Aplicativo', 'fone', '#7a1f2c', '#fff3ef', '#2a0d0d', '#fff', '#e4362e', '#fff', site('Leva Já', 'Peça pelo app', 'Baixar', 'app'), 'Aplicativos', 'Restaurante'],
  ['Site para Clínica', 'cruz', '#155a62', '#f2fbfb', '#0b3338', '#fff', '#118a94', '#fff', site('Clínica Vida', 'Cuidar de você é simples', 'Agendar', 'saude'), 'Criação de Sites', 'Empresa'],
  ['E-commerce', 'carrinho', '#4b1f8a', '#efe6ff', '#1c0b38', '#fff', '#7a35e8', '#fff', site('Passo', 'Corra no seu ritmo', 'Comprar', 'tenis'), 'Lojas Virtuais', 'E-commerce']
];
$('trilho').innerHTML = projetos.map(([n, i, luz, tela, cor, barra, acao, ac, html, s, r]) => `<button class="proj" data-orc="${s}|${r}" aria-label="${n}: quero um projeto assim"><span class="foto" aria-hidden="true" style="--luz:${luz}"><span class="pc" style="--tela:${tela};--cor:${cor};--barra:${barra};--acao:${acao};--acao-cor:${ac}">${html}</span></span><span class="etq">${ico(i)}${n}</span></button>`).join('');
const trilho = $('trilho');
const passo = () => trilho.children[1].offsetLeft - trilho.children[0].offsetLeft;
const visiveis = () => Math.max(1, Math.round(trilho.clientWidth / passo()));
const paginas = () => Math.ceil(projetos.length / visiveis());
const pagina = () => trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4 ? paginas() - 1 : Math.round(trilho.scrollLeft / (passo() * visiveis()));
const ir = p => trilho.scrollTo({left: p * visiveis() * passo(), behavior: 'smooth'});
function marca() {
  const p = pagina(), t = paginas();
  if ($('pontos').children.length !== t) $('pontos').innerHTML = Array.from({length: t}, (_, i) => `<button aria-label="Página ${i + 1} de projetos"></button>`).join('');
  [...$('pontos').children].forEach((b, i) => b.setAttribute('aria-current', i === p));
  $('ant').disabled = p === 0; $('prox').disabled = p === t - 1;
}
$('ant').addEventListener('click', () => ir(pagina() - 1));
$('prox').addEventListener('click', () => ir(pagina() + 1));
$('pontos').addEventListener('click', e => { const i = [...$('pontos').children].indexOf(e.target); if (i >= 0) ir(i); });
trilho.addEventListener('scroll', marca, {passive: true});
const medidor = new ResizeObserver(marca); medidor.observe(trilho);

// Como funciona
const passos = [['Briefing', 'prancheta', 'Entendemos a sua necessidade.'], ['Proposta', 'lapis', 'Apresentamos a melhor solução.'], ['Desenvolvimento', 'codigo', 'Colocamos o projeto em prática.'], ['Acompanhamento', 'monitor', 'Você acompanha todas as etapas.'], ['Entrega', 'foguete', 'Projeto finalizado e pronto para crescer.']];
$('passos').innerHTML = passos.map(([n, i, t], k) => `<li>${ico(i)}<h3>${k + 1}. ${n}</h3><p>${t}</p>${k < 4 ? ico('dupla', 'i vai') : ''}</li>`).join('');

// Orçamento
const grupo = (id, tipo, nomes) => $(id).innerHTML = nomes.map((n, i) => `<label for="${id}-${i}"><input type="${tipo}" id="${id}-${i}" name="${id}" value="${n}">${n}</label>`).join('');
grupo('op-servico', 'checkbox', servicos.map(s => s[0]));
grupo('op-ramo', 'radio', [...ramos, 'Outro']);
const campos = [...$('form').querySelectorAll('input,textarea')];
function orcamento() {
  const v = n => campos.filter(c => c.name === n && c.checked).map(c => c.value).join(', ');
  const nome = $('nome').value.trim();
  const linhas = [['Preciso de', v('op-servico')], ['Ramo', v('op-ramo')], ['Empresa', $('negocio').value.trim()], ['Ideia', $('detalhes').value.trim()]].filter(x => x[1]).map(x => x.join(': '));
  const m = [`Olá! ${nome ? `Sou ${nome} e quero` : 'Quero'} um orçamento.`, ...linhas].join('\n');
  $('mensagem').textContent = m;
  $('enviar').href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(m)}`;
}
$('form').addEventListener('input', orcamento);
$('form').addEventListener('submit', e => e.preventDefault());
const abre = s => { $('menu').classList.toggle('aberto', s); $('abrir-menu').setAttribute('aria-expanded', s); };
const fechaSub = () => document.querySelectorAll('.topo details').forEach(d => d.open = false);
document.addEventListener('click', e => {
  if (!e.target.closest('.topo details')) fechaSub();
  const b = e.target.closest('[data-orc]'); if (!b) return;
  b.dataset.orc.split('|').forEach(x => { const c = campos.find(y => y.value === x && y.name); if (c) c.checked = true; });
  orcamento(); fechaSub(); abre(false); $('orc').showModal();
});
$('fechar-orc').addEventListener('click', () => $('orc').close());
$('orc').addEventListener('click', e => { if (e.target === $('orc')) $('orc').close(); });
orcamento();

// Menu no celular
$('abrir-menu').addEventListener('click', () => abre(!$('menu').classList.contains('aberto')));
$('menu').addEventListener('click', e => { if (e.target.closest('a')) abre(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { fechaSub(); abre(false); } });
}
