/* ══════════════════════════════════════════════════════════
   BLESSED OVERSIZE — cruz de partículas (canvas 2D)
   Poeira dourada e cor de osso que se organiza em uma cruz
   quando a seção entra na tela, depois respira devagar.
   ══════════════════════════════════════════════════════════ */
window.BlessedCruz = (function () {
  'use strict';

  function mount(canvas) {
    var ctx = canvas.getContext('2d');
    var reduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, particulas = [], progresso = 0, iniciado = false, visivel = false, raf = null;

    function redimensiona() {
      var r = canvas.getBoundingClientRect();
      var w = Math.round(r.width), h = Math.round(r.height);
      if (w < 2 || h < 2) return;
      if (w === W && h === H) return;
      W = w; H = h;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      constroi();
    }

    function constroi() {
      particulas = [];
      var qtd = Math.min(950, Math.round((W * H) / 850));
      var cx = W / 2, cy = H / 2;
      var alturaBraco = Math.min(W, H) * 0.60;
      var larguraBraco = alturaBraco * 0.15;
      var larguraTravessa = Math.min(W, H) * 0.42;
      var alturaTravessa = larguraBraco * 0.94;
      var yTravessa = cy - alturaBraco * 0.15;

      for (var i = 0; i < qtd; i++) {
        var naTravessa = Math.random() < 0.36;
        var tx, ty;
        if (naTravessa) {
          tx = cx + (Math.random() - 0.5) * larguraTravessa;
          ty = yTravessa + (Math.random() - 0.5) * alturaTravessa;
        } else {
          tx = cx + (Math.random() - 0.5) * larguraBraco;
          ty = cy - alturaBraco * 0.5 + Math.random() * alturaBraco;
        }
        var ang = Math.random() * Math.PI * 2;
        var raio = Math.max(W, H) * (0.55 + Math.random() * 0.55);
        particulas.push({
          x: cx + Math.cos(ang) * raio,
          y: cy + Math.sin(ang) * raio,
          tx: tx, ty: ty,
          tam: 0.6 + Math.random() * 1.7,
          atraso: Math.random() * 0.55,
          semente: Math.random() * 1000,
          dourado: Math.random() > 0.22
        });
      }
    }

    function desenha(agora) {
      raf = requestAnimationFrame(desenha);
      if (!visivel) return;
      ctx.clearRect(0, 0, W, H);
      var t = agora * 0.001;
      var p = reduzido ? 1 : Math.min(1, progresso);

      for (var i = 0; i < particulas.length; i++) {
        var pt = particulas[i];
        var base = pt.atraso * 0.45;
        var local = Math.max(0, Math.min(1, (p - base) / (1 - base || 1)));
        var e = 1 - Math.pow(1 - local, 3);
        var x = pt.x + (pt.tx - pt.x) * e;
        var y = pt.y + (pt.ty - pt.y) * e;
        if (local >= 1 && !reduzido) {
          x += Math.sin(t * 0.55 + pt.semente) * 0.7;
          y += Math.cos(t * 0.45 + pt.semente) * 0.7;
        }
        var alpha = 0.22 + 0.58 * local;
        ctx.beginPath();
        ctx.fillStyle = pt.dourado ? 'rgba(214,169,59,' + alpha + ')' : 'rgba(237,233,226,' + (alpha * 0.65) + ')';
        ctx.arc(x, y, pt.tam, 0, 6.284);
        ctx.fill();
      }

      if (!reduzido && progresso < 1) progresso = Math.min(1, progresso + 0.012);
    }

    function dispara() {
      if (iniciado) return;
      iniciado = true;
      if (reduzido) progresso = 1;
    }

    redimensiona();
    if (window.ResizeObserver) new ResizeObserver(redimensiona).observe(canvas);
    window.addEventListener('resize', redimensiona);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entradas) {
        var e = entradas[0];
        visivel = e.isIntersecting;
        if (visivel) dispara();
      }, { threshold: .18 });
      io.observe(canvas.closest('section') || canvas);
    } else { visivel = true; dispara(); }

    document.addEventListener('visibilitychange', function () { if (document.hidden) visivel = false; });

    raf = requestAnimationFrame(desenha);

    return { disparar: function () { visivel = true; dispara(); }, quadro: desenha };
  }

  return { mount: mount };
})();
