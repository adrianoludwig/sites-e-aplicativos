{
const $ = id => document.getElementById(id);
const real = n => n.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
document.querySelectorAll('[data-marca]').forEach(e => e.textContent = SITE.nome);

// Desenhos (viewBox 100x100)
const D = {
  pizza: '<ellipse cx="52" cy="56" rx="44" ry="42" fill="#17130f22"/><circle cx="50" cy="50" r="43" fill="#c9782f"/><circle cx="50" cy="50" r="36" fill="#ffd36b"/><g fill="#cf2c17"><circle cx="37" cy="33" r="8"/><circle cx="64" cy="36" r="8"/><circle cx="33" cy="60" r="8"/><circle cx="60" cy="66" r="8"/></g><g fill="#3b7a35"><path d="M48 44q8-6 10 4-8 5-10-4zM44 72q2-9 10-4-2 8-10 4zM70 52q7-4 8 4-7 3-8-4z"/></g><path d="M50 50V7M50 50l37 21M50 50L13 71" stroke="#a85e20" stroke-width="2"/>',
  massa: '<ellipse cx="50" cy="86" rx="38" ry="6" fill="#17130f22"/><path d="M14 46q4-26 36-26t36 26z" fill="#ffd36b"/><path d="M20 44q8-18 20-4t22-6 18 10M28 34q12-10 24 0t20 0" fill="none" stroke="#d99a2b" stroke-width="4"/><path d="M36 30q14-14 28 0 2 10-14 10T36 30z" fill="#cf2c17"/><path d="M48 24q9-9 13 2-8 6-13-2z" fill="#3b7a35"/><path d="M6 46h88q-4 38-44 38T6 46z" fill="#fff"/><path d="M50 84q40 0 44-38H76q-2 30-26 38z" fill="#e3dccf"/>',
  suco: '<ellipse cx="50" cy="93" rx="26" ry="5" fill="#17130f22"/><path d="M62 4l8 3-12 34h-8z" fill="#1b3fc4"/><path d="M24 24h52l-7 68H31z" fill="#fff"/><path d="M27 38h46l-5 50H32z" fill="#ff9d2e"/><path d="M62 38h11l-5 50h-9z" fill="#e07d12"/><circle cx="74" cy="26" r="15" fill="#ffc928"/><circle cx="74" cy="26" r="10" fill="#fff0b8"/>',
  doce: '<ellipse cx="50" cy="88" rx="36" ry="6" fill="#17130f22"/><path d="M12 58L82 30l8 26v26H12z" fill="#7a4326"/><path d="M12 58h78v8H12zM12 74h78v8H12z" fill="#ffe9c4"/><path d="M12 58L82 30l8 26z" fill="#5a2c16"/><circle cx="62" cy="32" r="10" fill="#cf2c17"/><path d="M62 24q2-12 12-14" fill="none" stroke="#3b7a35" stroke-width="3"/>',
  camiseta: '<path d="M32 12l-26 16 10 22 12-6v46h44V44l12 6 10-22-26-16q-18 14-36 0z" fill="#fff"/><path d="M60 90h12V44l12 6 10-22-26-16-6 4z" fill="#dcd4ec"/><path d="M32 12q18 26 36 0l-5-2q-13 14-26 0z" fill="#5b2a86"/><circle cx="50" cy="56" r="12" fill="#ff8a3c"/>',
  vestido: '<path d="M36 8v16l6 16-26 48q34 10 68 0L58 40l6-16V8h-5v14q-9 8-18 0V8z" fill="#e4477b"/><path d="M58 40l26 48q-12 4-24 5z" fill="#b92d5d"/><path d="M41 38h18v6H41z" fill="#ffc928"/>',
  bolsa: '<ellipse cx="50" cy="91" rx="38" ry="5" fill="#17130f22"/><path d="M30 42q0-32 20-32t20 32" fill="none" stroke="#6b3a1c" stroke-width="6"/><path d="M14 38h72l6 50H8z" fill="#c9782f"/><path d="M70 38h16l6 50H72z" fill="#a35c1d"/><path d="M40 38h20v18H40z" fill="#6b3a1c"/><circle cx="50" cy="52" r="4" fill="#ffc928"/>',
  fone: '<path d="M16 60q-4-46 34-46t34 46" fill="none" stroke="#17130f" stroke-width="8"/><rect x="8" y="52" width="22" height="36" rx="9" fill="#0b7a75"/><rect x="70" y="52" width="22" height="36" rx="9" fill="#085a56"/><rect x="25" y="54" width="8" height="32" rx="4" fill="#17130f"/><rect x="67" y="54" width="8" height="32" rx="4" fill="#17130f"/>',
  relogio: '<path d="M34 4h32l4 24H30zM30 72h40l-4 24H34z" fill="#0b7a75"/><rect x="22" y="22" width="56" height="56" rx="15" fill="#17130f"/><rect x="29" y="29" width="42" height="42" rx="9" fill="#d5f3ef"/><path d="M50 38v13l9 6" fill="none" stroke="#17130f" stroke-width="4"/><rect x="78" y="42" width="5" height="14" rx="2" fill="#17130f"/>',
  luminaria: '<ellipse cx="50" cy="91" rx="30" ry="5" fill="#17130f22"/><path d="M47 48h6v38h-6z" fill="#17130f"/><path d="M28 84h44v7H28z" fill="#17130f"/><path d="M34 10h32l18 42H16z" fill="#ffc928"/><path d="M56 10h10l18 42H64z" fill="#e5a90c"/>',
  rolo: '<rect x="12" y="14" width="62" height="26" rx="6" fill="#ffc928"/><path d="M12 32h62v2q0 6-6 6H18q-6 0-6-6z" fill="#e0a80f"/><path d="M74 26h14v26H50v12" fill="none" stroke="#17130f" stroke-width="5"/><rect x="43" y="62" width="14" height="32" rx="5" fill="#cf2c17"/>',
  lampada: '<path d="M50 8a30 30 0 0 1 17 55v9H33v-9A30 30 0 0 1 50 8z" fill="#ffd94f"/><path d="M58 9a30 30 0 0 1 9 54v9h-9q10-34 0-63z" fill="#efb51c"/><path d="M42 72V50l8 7 8-7v22" fill="none" stroke="#a86b00" stroke-width="3"/><path d="M35 75h30v7H35zM38 85h24v7H38z" fill="#17130f"/>',
  casa: '<ellipse cx="50" cy="90" rx="42" ry="5" fill="#17130f22"/><path d="M18 44h64v46H18z" fill="#fff"/><path d="M66 44h16v46H66z" fill="#d6dbe8"/><path d="M50 8L6 48h88z" fill="#cf2c17"/><path d="M50 8l44 40H76z" fill="#a31f0d"/><path d="M42 60h17v30H42z" fill="#24407a"/><path d="M25 54h12v12H25z" fill="#ffc928"/>'
};
const svg = n => `<svg viewBox="0 0 100 100" aria-hidden="true">${D[n]}</svg>`;

// Vitrine do topo
const ramos = [
  {ramo: 'Restaurante', nome: 'Forno da Vila', url: 'fornodavila.exemplo', cor: '#cf2c17', fundo: '#fff0cf', fig: 'pizza', titulo: 'Pizza no forno a lenha, na sua casa', sub: 'Peça pelo site e acompanhe a entrega.', botao: 'Fazer pedido', app: 'Seu pedido saiu para entrega', appBotao: 'Acompanhar',
   itens: [['pizza', 'Margherita', 'R$ 49'], ['massa', 'Espaguete', 'R$ 38'], ['suco', 'Suco natural', 'R$ 12']]},
  {ramo: 'Loja', nome: 'Ateliê Jambo', url: 'ateliejambo.exemplo', cor: '#5b2a86', fundo: '#f1e4fb', fig: 'vestido', titulo: 'A coleção nova já chegou', sub: 'Compre online ou reserve para provar na loja.', botao: 'Ver coleção', app: 'Vestido reservado para sábado', appBotao: 'Ver reserva',
   itens: [['camiseta', 'Camiseta', 'R$ 79'], ['vestido', 'Vestido', 'R$ 189'], ['bolsa', 'Bolsa', 'R$ 149']]},
  {ramo: 'E-commerce', nome: 'Ponto Verde', url: 'pontoverde.exemplo', cor: '#0b6b67', fundo: '#d9f2ee', fig: 'fone', titulo: 'Eletrônicos com envio para todo o Brasil', sub: 'Pix, cartão e frete calculado pelo CEP.', botao: 'Comprar agora', app: 'Fone sem fio no carrinho', appBotao: 'Pagar com Pix',
   itens: [['fone', 'Fone', 'R$ 219'], ['relogio', 'Relógio', 'R$ 349'], ['luminaria', 'Luminária', 'R$ 129']]},
  {ramo: 'Empresa', nome: 'Boa Obra', url: 'boaobra.exemplo', cor: '#24407a', fundo: '#dde6f8', fig: 'casa', titulo: 'Reforma com prazo e valor combinados', sub: 'Conheça os serviços e agende uma visita.', botao: 'Agendar visita', app: 'Visita técnica: terça, 14h', appBotao: 'Confirmar',
   itens: [['rolo', 'Pintura', 'por m²'], ['lampada', 'Elétrica', 'por ponto'], ['casa', 'Reforma', 'completa']]}
];
document.querySelector('.toldo').innerHTML = '<i></i>'.repeat(13);
function vitrine(i) {
  const r = ramos[i], h = document.querySelector('.heroi');
  h.style.setProperty('--cor', r.cor); h.style.setProperty('--cor2', r.fundo);
  $('placa').textContent = r.nome; $('url').textContent = r.url;
  $('tela').innerHTML = `<div class="chamada"><strong>${r.titulo}</strong><span>${r.sub}</span><em>${r.botao}</em>${svg(r.fig)}</div><div class="produtos">${r.itens.map(([f, n, p]) => `<div>${svg(f)}<span><b>${n}</b>${p}</span></div>`).join('')}</div>`;
  $('celular').innerHTML = `<header>${r.nome}</header>${svg(r.fig)}<p>${r.app}</p><footer>${r.appBotao}</footer>`;
  [...$('ramos').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
}
$('ramos').innerHTML = ramos.map(r => `<button type="button">${r.ramo}</button>`).join('');
[...$('ramos').children].forEach((b, i) => b.addEventListener('click', () => vitrine(i)));
vitrine(0);

// Serviços
const servicos = [
  ['Loja virtual', 'Catálogo, carrinho, frete e pagamento com Pix e cartão. Você cuida dos produtos e acompanha os pedidos em um painel.'],
  ['Aplicativo', 'Para o cliente pedir, agendar e acompanhar pelo celular, ou para a sua equipe trabalhar melhor no dia a dia.'],
  ['Site para empresa', 'Apresenta o negócio, mostra os serviços e leva o cliente direto para o seu contato.'],
  ['Cardápio digital', 'O cliente monta o pedido no celular e ele chega organizado para a cozinha.'],
  ['Página de venda', 'Uma página só, focada em uma campanha, um produto ou um lançamento.'],
  ['Sistema de gestão', 'Estoque, vendas, custos e caixa em um lugar, do jeito que a sua empresa funciona.']
];
$('lista-servicos').innerHTML = servicos.map(([n, t]) => `<article><h3>${n}</h3><p>${t}</p><a href="#orcamento" data-escolher="${n}">Pedir orçamento<span hidden> de ${n}</span></a></article>`).join('');

// Cardápio de exemplo
const menu = {
  Pizzas: [['Margherita', 'Molho, muçarela e manjericão', 49, 'pizza'], ['Calabresa', 'Calabresa, cebola e azeitona', 52, 'pizza'], ['Espaguete ao sugo', 'Molho de tomate da casa', 38, 'massa']],
  Bebidas: [['Suco de laranja', 'Natural, 400 ml', 12, 'suco'], ['Suco de maracujá', 'Natural, 400 ml', 13, 'suco']],
  Doces: [['Torta de chocolate', 'Fatia com cereja', 18, 'doce']]
};
const todos = Object.values(menu).flat();
const pedido = {'Margherita': 1, 'Suco de laranja': 2};
const TAXA = 8;
let aba = 'Pizzas', entrega = 'Entrega';
$('abas').innerHTML = Object.keys(menu).map(c => `<button type="button" data-aba="${c}">${c}</button>`).join('');
function cardapio() {
  $('abas').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.aba === aba));
  $('itens').innerHTML = menu[aba].map(([n, d, p, f]) => `<div class="item">${svg(f)}<span><b>${n}</b><small>${d}</small>${real(p)}</span><div class="qtd">${pedido[n] ? `<button type="button" data-item="${n}" data-soma="-1" aria-label="Tirar ${n}">−</button><span>${pedido[n]}</span>` : ''}<button type="button" class="mais" data-item="${n}" data-soma="1" aria-label="Adicionar ${n}">+</button></div></div>`).join('');
  conta();
}
function conta() {
  const l = todos.filter(([n]) => pedido[n]), q = l.reduce((s, [n]) => s + pedido[n], 0);
  const taxa = q && entrega === 'Entrega' ? TAXA : 0, t = l.reduce((s, [n, , p]) => s + p * pedido[n], 0) + taxa;
  $('qtd').textContent = q === 1 ? '1 item' : `${q} itens`;
  $('total').textContent = real(t);
  $('mensagem-pedido').textContent = q ? `Novo pedido pelo site\n\n${l.map(([n, , p]) => `${pedido[n]}x ${n}: ${real(p * pedido[n])}`).join('\n')}\n${taxa ? `Taxa de entrega: ${real(taxa)}\n` : ''}\n${entrega}\nTotal: ${real(t)}` : 'Adicione um item no cardápio para ver o pedido aqui.';
}
$('abas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { aba = b.dataset.aba; cardapio(); } });
$('itens').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const {item, soma} = b.dataset;
  pedido[item] = Math.max(0, (pedido[item] || 0) + +soma);
  cardapio();
  const f = [...$('itens').querySelectorAll('button')].filter(x => x.dataset.item === item);
  (f.find(x => x.dataset.soma === soma) || f[0]).focus({preventScroll: true});
});
document.querySelector('.entrega').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  entrega = b.dataset.entrega;
  document.querySelectorAll('.entrega button').forEach(x => x.setAttribute('aria-pressed', x === b));
  conta();
});
cardapio();

// Orçamento
const grupo = (id, tipo, nomes) => $(id).innerHTML = nomes.map((n, i) => `<label for="${id}-${i}"><input type="${tipo}" id="${id}-${i}" name="${id}" value="${n}">${n}</label>`).join('');
grupo('op-servico', 'checkbox', servicos.map(s => s[0]));
grupo('op-ramo', 'radio', ['Restaurante', 'Loja', 'E-commerce', 'Empresa', 'Outro']);
grupo('op-prazo', 'radio', ['O quanto antes', 'Em 1 a 2 meses', 'Só pesquisando']);
const campos = [...$('form').querySelectorAll('input,textarea')];
try {
  const g = JSON.parse(sessionStorage.orcamento || '{}');
  campos.forEach(c => { if (c.id in g) c.type === 'checkbox' || c.type === 'radio' ? c.checked = g[c.id] : c.value = g[c.id]; });
} catch {}
function orcamento() {
  const v = n => campos.filter(c => c.name === n && c.checked).map(c => c.value).join(', ');
  const nome = $('nome').value.trim(), neg = $('negocio').value.trim(), det = $('detalhes').value.trim();
  const linhas = [['Preciso de', v('op-servico')], ['Ramo', v('op-ramo')], ['Negócio', neg], ['Prazo', v('op-prazo')], ['Ideia', det]].filter(l => l[1]).map(l => l.join(': '));
  const m = `Olá! ${nome ? `Sou ${nome} e quero` : 'Quero'} um orçamento.` + (linhas.length ? '\n\n' + linhas.join('\n') : '');
  $('mensagem-orcamento').textContent = m;
  $('enviar').href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(m)}`;
  try { sessionStorage.orcamento = JSON.stringify(Object.fromEntries(campos.map(c => [c.id, /checkbox|radio/.test(c.type) ? c.checked : c.value]))); } catch {}
}
$('form').addEventListener('input', orcamento);
$('form').addEventListener('submit', e => e.preventDefault());
document.addEventListener('click', e => {
  const a = e.target.closest('[data-escolher]'); if (!a) return;
  const c = campos.find(x => x.value === a.dataset.escolher); if (c) { c.checked = true; orcamento(); }
});
orcamento();

// Menu no celular
const abre = s => { $('menu').classList.toggle('aberto', s); $('abrir-menu').setAttribute('aria-expanded', s); };
$('abrir-menu').addEventListener('click', () => abre(!$('menu').classList.contains('aberto')));
$('menu').addEventListener('click', e => { if (e.target.closest('a')) abre(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') abre(false); });
}
