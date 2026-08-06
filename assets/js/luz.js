/* ══════════════════════════════════════════════════════════
   BLESSED OVERSIZE — fundo: feixe de luz no escuro (WebGL puro)
   Duas hastes de luz dourada cruzando um breu quase preto,
   poeira em suspensão, brasa vermelha no canto. Reage ao mouse.
   ══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var canvas = document.getElementById('luz');
  if (!canvas) return;

  var gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'low-power' })
    || canvas.getContext('experimental-webgl');

  if (!gl) { document.body.classList.add('sem-gl'); canvas.style.display = 'none'; return; }

  var VERT = [
    'attribute vec2 p;',
    'void main(){ gl_Position = vec4(p,0.0,1.0); }'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',

    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }',

    'float feixe(vec2 p, vec2 origem, float ang, float alcance){',
    '  vec2 dir = vec2(sin(ang), cos(ang));',
    '  vec2 rel = p - origem;',
    '  float perp = dot(rel, vec2(-dir.y, dir.x));',
    '  float ao_longo = dot(rel, dir);',
    '  float nucleo = exp(-pow(perp*6.5, 2.0));',
    '  float halo = exp(-pow(perp*2.0, 2.0)) * 0.30;',
    '  float atenua = smoothstep(0.0, 0.4, ao_longo) * smoothstep(alcance, alcance*0.3, ao_longo);',
    '  return (nucleo + halo) * atenua;',
    '}',

    /* poeira: pontos pequenos dentro de células, não blocos cheios */
    'float poeira(vec2 p, float t, float freq){',
    '  vec2 gp = p*freq + vec2(t*0.06, -t*0.05);',
    '  vec2 celula = floor(gp);',
    '  vec2 local = fract(gp);',
    '  float existe = step(0.86, hash(celula+3.7));',
    '  vec2 alvo = vec2(hash(celula), hash(celula+11.3));',
    '  float d = length(local-alvo);',
    '  float ponto = smoothstep(0.09, 0.0, d);',
    '  float cintila = 0.35+0.65*sin(t*2.4 + hash(celula+8.1)*70.0);',
    '  return ponto*existe*cintila;',
    '}',

    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / u_res.xy;',
    '  vec2 p  = (gl_FragCoord.xy*2.0 - u_res.xy) / min(u_res.x, u_res.y);',
    '  float t = u_time;',

    '  float balanco = sin(t*0.045)*0.09 + u_mouse.x*0.08;',
    '  float a1 = 0.22 + balanco;',
    '  float a2 = -0.46 - balanco*0.5;',

    '  float f1 = feixe(p, vec2(-0.15,-1.2), a1, 2.9);',
    '  float f2 = feixe(p, vec2(0.65,-1.3), a2, 2.6) * 0.55;',

    '  vec3 douradoQuente = vec3(0.90,0.68,0.27);',
    '  vec3 douradoPalido = vec3(0.86,0.80,0.58);',
    '  vec3 col = vec3(0.012,0.010,0.009);',
    '  col += douradoQuente * f1 * 0.60;',
    '  col += douradoPalido * f2 * 0.42;',

    /* poeira NAO multiplica pelo brilho do feixe: se acoplasse, um grao caindo
       bem no nucleo do feixe soma alem de 1.0 e a GPU corta pra branco solido —
       um "pixel de erro" branco piscando. Mantemos ela numa faixa fixa e suave. */
    '  float po = poeira(p, t, 26.0) + poeira(p*1.7, t*1.3, 34.0)*0.7;',
    '  col += douradoQuente * min(po, 1.0) * 0.30;',

    '  float brasa = exp(-pow(length(p - vec2(0.88,0.92))*1.5, 2.0));',
    '  col += vec3(0.55,0.10,0.08) * brasa * 0.16;',

    '  float vinheta = smoothstep(1.35, 0.10, length(uv-0.5));',
    '  col *= (0.30 + 0.72*vinheta);',

    '  float ruido = hash(gl_FragCoord.xy + fract(t)) * 0.018;',
    '  gl_FragColor = vec4(col + ruido, 1.0);',
    '}'
  ].join('\n');

  function compila(tipo, src) {
    var s = gl.createShader(tipo);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('[luz] shader:', gl.getShaderInfoLog(s)); return null;
    }
    return s;
  }

  var vs = compila(gl.VERTEX_SHADER, VERT), fs = compila(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) { document.body.classList.add('sem-gl'); canvas.style.display = 'none'; return; }

  var prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { document.body.classList.add('sem-gl'); canvas.style.display = 'none'; return; }
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(prog, 'u_res');
  var uTime = gl.getUniformLocation(prog, 'u_time');
  var uMouse = gl.getUniformLocation(prog, 'u_mouse');

  var ESCALA = 0.55;
  function resize() {
    var vw = window.innerWidth || document.documentElement.clientWidth || 1280;
    var vh = window.innerHeight || document.documentElement.clientHeight || 720;
    var w = Math.max(2, Math.floor(vw * ESCALA));
    var h = Math.max(2, Math.floor(vh * ESCALA));
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w; canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  }
  window.addEventListener('resize', resize);
  resize();

  var mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener('pointermove', function (e) {
    var min = Math.min(window.innerWidth, window.innerHeight);
    tx = (e.clientX * 2 - window.innerWidth) / min;
    ty = -(e.clientY * 2 - window.innerHeight) / min;
  }, { passive: true });

  var reduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var t0 = performance.now(), oculto = false, ultimo = 0;
  document.addEventListener('visibilitychange', function () { oculto = document.hidden; });

  (function quadro(agora) {
    requestAnimationFrame(quadro);
    if (oculto) return;
    if (agora - ultimo < 33) return;
    ultimo = agora;
    resize();
    mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
    gl.uniform2f(uMouse, mx, my);
    gl.uniform1f(uTime, reduzido ? 8 : (agora - t0) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  })(t0);
})();
