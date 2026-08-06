/* ══════════════════════════════════════════════════════════
   BLESSED OVERSIZE — interface
   ══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  var dinheiro = function (v) { return BRL.format(v); };
  var TAMS = ['P', 'M', 'G', 'GG'];

  var porId = {};
  BLESSED_PRODUTOS.forEach(function (p) { porId[p.id] = p; });

  /* ══════════ WHATSAPP ══════════ */
  function linkZap(texto) {
    if (BLESSED_WHATS) return 'https://wa.me/' + BLESSED_WHATS + (texto ? '?text=' + encodeURIComponent(texto) : '');
    return null; // sem número cadastrado: usa o link curto + copia o texto
  }
  function abrirZap(texto) {
    var direto = linkZap(texto);
    if (direto) { window.open(direto, '_blank', 'noopener'); return; }
    if (texto && navigator.clipboard) {
      navigator.clipboard.writeText(texto).catch(function () {});
      avisa('Pedido copiado — cole na conversa do WhatsApp');
    }
    window.open(BLESSED_LINK, '_blank', 'noopener');
  }
  function hrefZap(texto) { return linkZap(texto) || BLESSED_LINK; }

  $$('#zapFlutua,#zapRodape,#zapFinal').forEach(function (a) {
    a.href = hrefZap('Olá! Vim pelo site da Blessed Oversize 🖤✝');
  });
  var elZapTam = $('#zapTamanho');
  if (elZapTam) elZapTam.href = hrefZap('Olá! Preciso de ajuda para escolher o tamanho certo. Minha altura é ___ e meu peso é ___.');

  /* ══════════ ABERTURA ══════════ */
  document.body.classList.add('travado');
  var abertura = $('#abertura'), barra = $('#aberturaBarra'), prog = 0;
  var timerAbertura = setInterval(function () {
    prog = Math.min(94, prog + Math.random() * 16);
    barra.style.width = prog + '%';
  }, 160);
  function fimAbertura() {
    clearInterval(timerAbertura);
    barra.style.width = '100%';
    setTimeout(function () { abertura.classList.add('fim'); document.body.classList.remove('travado'); }, 340);
  }
  window.addEventListener('load', function () { setTimeout(fimAbertura, 380); });
  setTimeout(fimAbertura, 4200);

  /* ══════════ CURSOR (cruz) ══════════ */
  var mira = $('#mira');
  if (window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('pointermove', function (e) {
      mira.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
    }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var alvo = e.target.closest('a,button,.peca,.opc,.mini,.filtro,.tam');
      mira.classList.toggle('perto', !!alvo);
    });
  }

  /* ══════════ TOPO / PROGRESSO ══════════ */
  var topo = $('#topo'), progresso = $('#progresso');
  function aoRolar() {
    var y = window.pageYOffset;
    topo.classList.toggle('fixo', y > 24);
    var alt = document.documentElement.scrollHeight - window.innerHeight;
    progresso.style.width = (alt > 0 ? (y / alt) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  var hamb = $('#hamburguer'), menuMob = $('#menuMobile');
  hamb.addEventListener('click', function () {
    hamb.classList.toggle('on'); menuMob.classList.toggle('on');
  });
  $$('#menuMobile a').forEach(function (a) {
    a.addEventListener('click', function () { hamb.classList.remove('on'); menuMob.classList.remove('on'); });
  });

  var linksMenu = $$('.menu a');
  if ('IntersectionObserver' in window) {
    var obsMenu = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        linksMenu.forEach(function (a) { a.classList.toggle('ativo', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['colecao', 'tecido', 'kit', 'tamanhos', 'familia'].forEach(function (id) {
      var s = document.getElementById(id); if (s) obsMenu.observe(s);
    });
  }

  /* ══════════ REVELA AO ROLAR ══════════ */
  var obsRevela = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var d = parseInt(e.target.dataset.d || 0, 10);
      setTimeout(function () { e.target.classList.add('dentro'); }, d);
      obsRevela.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  function observaRevela(raiz) { $$('.revela', raiz).forEach(function (el) { obsRevela.observe(el); }); }
  observaRevela(document);

  /* ══════════ LETREIRO ══════════ */
  var fita = BLESSED_MARQUEE.map(function (t) { return '<span>' + t + '</span>'; }).join('');
  $('#letreiro').innerHTML = fita + fita;

  /* ══════════ VITRINE ══════════ */
  var vitrine = $('#vitrine');
  function cartaoPeca(p) {
    return '' +
      '<article class="peca revela" data-id="' + p.id + '" data-cat="' + p.cat + '">' +
        '<div class="peca__foto">' +
          (p.tag ? '<span class="peca__selo">' + p.tag + '</span>' : '') +
          '<img src="' + p.img + '" alt="' + p.nome + '" loading="lazy">' +
          '<span class="peca__ver">Ver a peça</span>' +
        '</div>' +
        '<div class="peca__corpo">' +
          '<span class="peca__linha">' + p.linha + '</span>' +
          '<h3 class="peca__nome">' + p.nome + '</h3>' +
          '<span class="peca__cor">' + p.cor + '</span>' +
          '<p class="peca__ref">' + p.versiculo + '</p>' +
          '<div class="peca__preco"><b>' + dinheiro(p.preco) + '</b>' + (p.de ? '<s>' + dinheiro(p.de) + '</s>' : '') + '</div>' +
        '</div>' +
      '</article>';
  }
  vitrine.innerHTML = BLESSED_PRODUTOS.map(cartaoPeca).join('');
  observaRevela(vitrine);

  vitrine.addEventListener('click', function (e) {
    var peca = e.target.closest('.peca'); if (!peca) return;
    var p = porId[peca.dataset.id];
    if (p.cat === 'kits') {
      var alvo = $('#kit');
      var topoAlvo = alvo.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: topoAlvo, behavior: 'smooth' });
      return;
    }
    abreFicha(p);
  });

  function aplicaFiltro(f) {
    $$('#filtros .filtro').forEach(function (b) { b.classList.toggle('on', b.dataset.f === f); });
    $$('.peca', vitrine).forEach(function (c) {
      var mostra = f === 'todos' || c.dataset.cat === f;
      c.classList.add('saindo');
      setTimeout(function () {
        c.classList.toggle('some', !mostra);
        if (mostra) requestAnimationFrame(function () { c.classList.remove('saindo'); });
      }, 200);
    });
  }
  $('#filtros').addEventListener('click', function (e) {
    var b = e.target.closest('.filtro'); if (b) aplicaFiltro(b.dataset.f);
  });
  $$('[data-ir]').forEach(function (a) {
    a.addEventListener('click', function () { setTimeout(function () { aplicaFiltro(a.dataset.ir); }, 280); });
  });

  /* ══════════ FICHA DO PRODUTO ══════════ */
  var janelaFicha = $('#ficha'), tamSelecionado = null, produtoAberto = null;

  function abreFicha(p) {
    produtoAberto = p; tamSelecionado = 'M';
    $('#fichaImg').src = p.img; $('#fichaImg').alt = p.nome;
    $('#fichaLinha').textContent = p.linha;
    $('#fichaNome').textContent = p.nome;
    $('#fichaFrase').textContent = '“' + p.frase + '”';
    $('#fichaRef').textContent = p.versiculo;
    $('#fichaSobre').textContent = p.sobre;
    $('#fichaDetalhes').innerHTML = p.detalhes.map(function (d) { return '<li>' + d + '</li>'; }).join('');
    $('#fichaPreco').textContent = dinheiro(p.preco);
    $('#fichaDe').textContent = p.de ? dinheiro(p.de) : '';
    var mostraTam = p.cat === 'camisetas';
    $('#fichaTam').style.display = mostraTam ? '' : 'none';
    $('#fichaTams').innerHTML = TAMS.map(function (t) {
      return '<button class="tam' + (t === tamSelecionado ? ' on' : '') + '" data-t="' + t + '">' + t + '</button>';
    }).join('');
    $('#fichaZap').href = hrefZap('Olá! Tenho interesse na peça "' + p.nome + '" (' + p.versiculo + '). Ainda tem disponível?');
    abrirJanela(janelaFicha);
  }
  $('#fichaTams').addEventListener('click', function (e) {
    var b = e.target.closest('.tam'); if (!b) return;
    tamSelecionado = b.dataset.t;
    $$('.tam', $('#fichaTams')).forEach(function (t) { t.classList.toggle('on', t === b); });
  });
  $('#fichaAdd').addEventListener('click', function () {
    if (!produtoAberto) return;
    adicionaCarrinho({
      id: produtoAberto.id, nome: produtoAberto.nome, info: produtoAberto.linha + ' · ' + produtoAberto.cor,
      tamanho: produtoAberto.cat === 'camisetas' ? tamSelecionado : null,
      preco: produtoAberto.preco, img: produtoAberto.img
    });
    fechaJanela(janelaFicha);
    avisa(produtoAberto.nome + ' na sacola ✝');
  });

  /* ══════════ JANELAS (modais) ══════════ */
  function abrirJanela(j) { j.classList.add('on'); document.body.classList.add('travado'); }
  function fechaJanela(j) { j.classList.remove('on'); if (!$('.janela.on')) document.body.classList.remove('travado'); }
  $$('.janela').forEach(function (j) {
    $$('[data-fecha]', j).forEach(function (b) { b.addEventListener('click', function () { fechaJanela(j); }); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var aberta = $('.janela.on'); if (aberta) fechaJanela(aberta);
    fechaGaveta();
  });

  /* ══════════ TECIDO 3D ══════════ */
  var camisetas = BLESSED_PRODUTOS.filter(function (p) { return p.cat === 'camisetas'; });
  var tecidoPadrao = porId['my-hope'] || camisetas[0];
  var visorTecido = null;

  function montaTrocaTecido() {
    var caixa = $('#tecidoTroca');
    caixa.innerHTML = camisetas.map(function (p) {
      return '<button class="mini' + (p.id === tecidoPadrao.id ? ' on' : '') + '" data-id="' + p.id + '" title="' + p.nome + '">' +
        '<img src="' + p.img + '" alt=""></button>';
    }).join('');
    caixa.addEventListener('click', function (e) {
      var b = e.target.closest('.mini'); if (!b) return;
      $$('.mini', caixa).forEach(function (m) { m.classList.toggle('on', m === b); });
      if (visorTecido) visorTecido.setProduto(porId[b.dataset.id]);
    });
  }
  montaTrocaTecido();

  if (!BlessedTecido.suportado) {
    $('#palco').classList.add('pronto');
    $('#palco').querySelector('.palco__carregando').textContent = 'seu navegador não suporta 3D — veja as fotos no catálogo';
  }
  var obsPalco = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    if (!visorTecido && BlessedTecido.suportado) {
      visorTecido = BlessedTecido.criar($('#palco'), { folga: 1.5 });
      if (visorTecido) visorTecido.setProduto(tecidoPadrao);
    }
    obsPalco.disconnect();
  }, { rootMargin: '260px' });
  obsPalco.observe($('#tecido'));

  /* ══════════ CRUZ DE PARTÍCULAS ══════════ */
  BlessedCruz.mount($('#cruzCanvas'));

  /* ══════════ MONTE SEU KIT ══════════ */
  var bones = BLESSED_PRODUTOS.filter(function (p) { return p.cat === 'bones'; });
  var kitCamisa = null, kitBone = null;
  var PRECO_KIT = 139.90, DE_KIT = 174.80;

  function opcaoKit(p) {
    return '<button class="opc" data-id="' + p.id + '" title="' + p.nome + ' — ' + p.cor + '"><img src="' + p.img + '" alt=""></button>';
  }
  $('#kitCamisetas').innerHTML = camisetas.map(opcaoKit).join('');
  $('#kitBones').innerHTML = bones.map(opcaoKit).join('');

  function atualizaKit() {
    var txt = '';
    if (kitCamisa) txt += '<b>' + porId[kitCamisa].nome + '</b>' + porId[kitCamisa].cor;
    if (kitCamisa && kitBone) txt += ' + ';
    if (kitBone) txt += (kitCamisa ? '' : '<b>') + porId[kitBone].nome + (kitCamisa ? '' : '</b>' + porId[kitBone].cor);
    $('#kitItens').innerHTML = txt || 'Escolha as duas peças ao lado.';
    $('#kitAdd').disabled = !(kitCamisa && kitBone);
  }
  function ligaOpcoes(caixaId, aoEscolher) {
    $(caixaId).addEventListener('click', function (e) {
      var b = e.target.closest('.opc'); if (!b) return;
      $$('.opc', $(caixaId)).forEach(function (o) { o.classList.toggle('on', o === b); });
      aoEscolher(b.dataset.id);
      atualizaKit();
    });
  }
  ligaOpcoes('#kitCamisetas', function (id) { kitCamisa = id; });
  ligaOpcoes('#kitBones', function (id) { kitBone = id; });

  $('#kitAdd').addEventListener('click', function () {
    if (!kitCamisa || !kitBone) return;
    var c = porId[kitCamisa], b = porId[kitBone];
    adicionaCarrinho({
      id: 'kit:' + kitCamisa + ':' + kitBone,
      nome: 'Kit ' + c.nome + ' + ' + b.nome,
      info: 'Camiseta ' + c.cor + ' · Boné ' + b.cor + ' — tamanho a confirmar no WhatsApp',
      tamanho: null, preco: PRECO_KIT, img: c.img
    });
    avisa('Kit adicionado à sacola ✝');
  });

  /* ══════════ FAMÍLIA / FEEDBACKS ══════════ */
  $('#familiaLista').innerHTML = BLESSED_FEEDBACKS.map(function (d) {
    return '<article class="depo"><span class="depo__aspas">“</span>' +
      '<p>' + d.t + '</p>' +
      '<div class="depo__quem"><b>' + d.n + '</b><span>' + d.l + '</span></div></article>';
  }).join('');

  /* ══════════ SACOLA (carrinho) ══════════ */
  var CHAVE = 'blessed_sacola_v1';
  var sacola = [];
  try { sacola = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { sacola = []; }

  var veu = $('#veu'), gaveta = $('#gaveta');
  function abreGaveta() { gaveta.classList.add('on'); veu.classList.add('on'); document.body.classList.add('travado'); }
  function fechaGaveta() { gaveta.classList.remove('on'); veu.classList.remove('on'); if (!$('.janela.on')) document.body.classList.remove('travado'); }
  $('#sacolaBtn').addEventListener('click', abreGaveta);
  $('#gavetaFechar').addEventListener('click', fechaGaveta);
  veu.addEventListener('click', fechaGaveta);

  function salvaSacola() { try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch (e) {} }
  function chaveItem(id, tamanho) { return id + '::' + (tamanho || ''); }
  function totalSacola() { return sacola.reduce(function (s, i) { return s + i.preco * i.q; }, 0); }

  function adicionaCarrinho(item) {
    var ch = chaveItem(item.id, item.tamanho);
    var existente = sacola.filter(function (i) { return chaveItem(i.id, i.tamanho) === ch; })[0];
    if (existente) existente.q++; else sacola.push({
      id: item.id, nome: item.nome, info: item.info, tamanho: item.tamanho, preco: item.preco, img: item.img, q: 1
    });
    salvaSacola(); renderizaSacola(true);
  }
  function mudaQtd(ch, d) {
    var it = sacola.filter(function (i) { return chaveItem(i.id, i.tamanho) === ch; })[0]; if (!it) return;
    it.q += d;
    if (it.q < 1) sacola = sacola.filter(function (i) { return chaveItem(i.id, i.tamanho) !== ch; });
    salvaSacola(); renderizaSacola();
  }
  function removeItem(ch) {
    sacola = sacola.filter(function (i) { return chaveItem(i.id, i.tamanho) !== ch; });
    salvaSacola(); renderizaSacola();
  }

  function renderizaSacola(pulso) {
    var n = sacola.reduce(function (s, i) { return s + i.q; }, 0);
    $('#sacolaN').textContent = n;
    if (pulso) { $('#sacolaN').style.transform = 'scale(1.3)'; setTimeout(function () { $('#sacolaN').style.transform = ''; }, 220); }

    var corpo = $('#gavetaCorpo');
    if (!sacola.length) {
      corpo.innerHTML = '<div class="gaveta__vazia"><b>Sua sacola está vazia</b><span>Escolha uma peça e monte seu pedido.</span></div>';
    } else {
      corpo.innerHTML = sacola.map(function (i) {
        var ch = chaveItem(i.id, i.tamanho);
        return '<div class="item">' +
          '<img src="' + i.img + '" alt="">' +
          '<div><b>' + i.nome + (i.tamanho ? ' · ' + i.tamanho : '') + '</b><small>' + i.info + '</small>' +
          '<span class="item__preco">' + dinheiro(i.preco * i.q) + '</span>' +
          '<div class="item__qtd"><button data-q="-1" data-ch="' + ch + '">−</button>' +
          '<span>' + i.q + '</span><button data-q="1" data-ch="' + ch + '">+</button></div></div>' +
          '<button class="item__x" data-x="' + ch + '" aria-label="Remover">✕</button></div>';
      }).join('');
    }
    var total = totalSacola();
    $('#totalTxt').textContent = dinheiro(total);
    $('#fecharPedido').disabled = !sacola.length;
  }
  $('#gavetaCorpo').addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'); if (q) return mudaQtd(q.dataset.ch, parseInt(q.dataset.q, 10));
    var x = e.target.closest('[data-x]'); if (x) removeItem(x.dataset.x);
  });

  function textoPedido() {
    if (!sacola.length) return 'Olá! Vim pelo site da Blessed Oversize e quero fazer um pedido.';
    var l = ['Olá, Blessed! Quero fechar este pedido:', ''];
    sacola.forEach(function (i) {
      l.push('• ' + i.q + 'x ' + i.nome + (i.tamanho ? ' (tam. ' + i.tamanho + ')' : '') + ' — ' + dinheiro(i.preco * i.q));
    });
    l.push('', 'Total: ' + dinheiro(totalSacola()));
    return l.join('\n');
  }

  var janelaPedido = $('#pedido');
  $('#fecharPedido').addEventListener('click', function () {
    if (!sacola.length) return;
    $('#pedidoResumo').innerHTML = sacola.map(function (i) {
      return '<div><span>' + i.q + 'x ' + i.nome + (i.tamanho ? ' (' + i.tamanho + ')' : '') + '</span><b>' + dinheiro(i.preco * i.q) + '</b></div>';
    }).join('') + '<div style="border-top:1px solid var(--linha);padding-top:9px;margin-top:4px"><span>Total</span><b>' + dinheiro(totalSacola()) + '</b></div>';
    $('#pedidoZap').href = hrefZap(textoPedido());
    $('#pedidoZap').onclick = BLESSED_WHATS ? null : function () { abrirZap(textoPedido()); return false; };
    fechaGaveta();
    abrirJanela(janelaPedido);
  });

  /* ══════════ AVISO (toast) ══════════ */
  var elAviso = $('#aviso'), tAviso;
  function avisa(msg) {
    elAviso.textContent = msg;
    elAviso.classList.add('on');
    clearTimeout(tAviso);
    tAviso = setTimeout(function () { elAviso.classList.remove('on'); }, 2400);
  }

  /* ══════════ DIVERSOS ══════════ */
  $('#ano').textContent = new Date().getFullYear();
  renderizaSacola();

  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var alvo = document.querySelector(id); if (!alvo) return;
      e.preventDefault();
      var topoAlvo = alvo.getBoundingClientRect().top + window.pageYOffset - (window.innerWidth > 1080 ? 74 : 64) - 10;
      window.scrollTo({ top: topoAlvo, behavior: 'smooth' });
    });
  });
})();
