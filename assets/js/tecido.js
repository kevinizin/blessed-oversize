/* ══════════════════════════════════════════════════════════
   BLESSED OVERSIZE — o tecido em 3D (Three.js)
   Um retalho de malha dependurado, com a estampa real do
   produto, dobras de pano de verdade e luz de vitral.
   ══════════════════════════════════════════════════════════ */
window.BlessedTecido = (function () {
  'use strict';

  var SUPORTADO = (function () {
    try {
      var c = document.createElement('canvas');
      return !!(window.THREE && window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  })();

  var FINO = window.matchMedia && window.matchMedia('(pointer:fine)').matches;
  var REDUZIDO = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* textura de trama fina, usada como relevo (bump) para pegar luz como pano de verdade */
  function texturaTrama() {
    var c = document.createElement('canvas');
    c.width = c.height = 256;
    var x = c.getContext('2d');
    x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(0,0,0,.16)'; x.lineWidth = 1;
    for (var i = 0; i < 256; i += 3) {
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke();
    }
    x.strokeStyle = 'rgba(255,255,255,.10)';
    for (var j = 0; j < 256; j += 3) {
      x.beginPath(); x.moveTo(0, j); x.lineTo(256, j); x.stroke();
    }
    for (var k = 0; k < 1400; k++) {
      x.fillStyle = 'rgba(' + (Math.random() > .5 ? '255,255,255,' : '0,0,0,') + (Math.random() * .05) + ')';
      x.fillRect(Math.random() * 256, Math.random() * 256, 1, 1);
    }
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(7, 9);
    return t;
  }

  /* aplica a dobra de pano na geometria: 2-3 vincos verticais suaves + arqueado central */
  function dobra(geo) {
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i);
      var vinco = Math.sin(x * 2.3 + 0.5) * 0.11 + Math.sin(x * 5.4 + 1.6) * 0.035;
      var arco = -Math.cos(x * 0.85) * 0.16;
      var peso = (0.5 - y * 0.5) * 0.05; // parte de baixo cede um pouco mais
      pos.setZ(i, vinco + arco + peso);
    }
    geo.computeVertexNormals();
    geo.userData.zBase = Float32Array.from({ length: pos.count }, function (_, i) { return pos.getZ(i); });
  }

  function frente(w, h, cor) {
    var geo = new THREE.PlaneGeometry(w, h, 44, 56);
    dobra(geo);
    var mat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: .92, metalness: 0,
      bumpMap: texturaTrama(), bumpScale: .012,
      transparent: true, opacity: 1
    });
    var mesh = new THREE.Mesh(geo, mat);
    return mesh;
  }

  function verso(w, h, cor) {
    var geo = new THREE.PlaneGeometry(w, h, 24, 30);
    dobra(geo);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) pos.setZ(i, pos.getZ(i) - 0.05);
    geo.computeVertexNormals();
    var mat = new THREE.MeshStandardMaterial({ color: cor || 0x0c0c0d, roughness: .95, metalness: 0 });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.y = Math.PI;
    mesh.position.z = -0.05;
    return mesh;
  }

  function cenaCatedral(renderer) {
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0c0e);

    scene.add(new THREE.AmbientLight(0x2b2418, .5));

    var chave = new THREE.DirectionalLight(0xF3D98A, 1.35);
    chave.position.set(-3.4, 3.6, 4.2); scene.add(chave);

    var contorno = new THREE.PointLight(0xC42127, 2.2, 22);
    contorno.position.set(3.6, -1, -3); scene.add(contorno);

    var topo = new THREE.PointLight(0xF3D98A, 1.1, 18);
    topo.position.set(0, 4.5, 1.2); scene.add(topo);

    var enchimento = new THREE.DirectionalLight(0x4A4038, .35);
    enchimento.position.set(2, -2, 3); scene.add(enchimento);

    return scene;
  }

  function encaixar(obj, camera, folga) {
    var box = new THREE.Box3().setFromObject(obj);
    var tam = box.getSize(new THREE.Vector3());
    var centro = box.getCenter(new THREE.Vector3());
    obj.position.sub(centro);
    var maior = Math.max(tam.x, tam.y, tam.z);
    var fov = camera.fov * Math.PI / 180;
    var dist = (maior / 2) / Math.tan(fov / 2) * (folga || 1.5);
    camera.position.set(dist * 0.16, dist * 0.06, dist);
    camera.lookAt(0, 0, 0);
    camera.near = dist / 100; camera.far = dist * 10;
    camera.updateProjectionMatrix();
    return dist;
  }

  function Visor(el, opts) {
    opts = opts || {};
    this.el = el; this.opts = opts;
    this.canvas = document.createElement('canvas');
    el.insertBefore(this.canvas, el.firstChild);

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = cenaCatedral(this.renderer);
    this.camera = new THREE.PerspectiveCamera(30, 1, .1, 100);
    this.grupo = new THREE.Group();
    this.scene.add(this.grupo);

    this.texLoader = new THREE.TextureLoader();
    this.tokenTex = 0;
    this.tempo = 0;
    this.visivel = true;
    this.pausado = false;

    var W = 2.5, H = 3.2;
    this.frenteMesh = frente(W, H);
    this.versoMesh = verso(W, H);
    this.grupo.add(this.versoMesh, this.frenteMesh);
    encaixar(this.grupo, this.camera, opts.folga || 1.5);

    if (FINO && THREE.OrbitControls) {
      var c = new THREE.OrbitControls(this.camera, this.canvas);
      c.enableDamping = true; c.dampingFactor = .08;
      c.enablePan = false; c.enableZoom = false;
      c.minPolarAngle = 1.0; c.maxPolarAngle = Math.PI - 1.0;
      c.minAzimuthAngle = -0.9; c.maxAzimuthAngle = 0.9;
      c.rotateSpeed = .7;
      c.autoRotate = !REDUZIDO; c.autoRotateSpeed = .9;
      this.controles = c;
      var self = this, tmr;
      this.canvas.addEventListener('pointerdown', function () {
        self.el.classList.add('tocado'); c.autoRotate = false; clearTimeout(tmr);
      });
      window.addEventListener('pointerup', function () {
        clearTimeout(tmr); tmr = setTimeout(function () { if (!REDUZIDO) c.autoRotate = true; }, 2400);
      });
    } else {
      this._ligaToque();
    }

    this.onResize = this.redimensiona.bind(this);
    window.addEventListener('resize', this.onResize);
    if (window.ResizeObserver) { this.ro = new ResizeObserver(this.onResize); this.ro.observe(el); }

    var self2 = this;
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(function (e) { self2.visivel = e[0].isIntersecting; }, { threshold: .02 });
      this.io.observe(el);
    }
    document.addEventListener('visibilitychange', function () { self2.pausado = document.hidden; });

    this.redimensiona();
    this._loop = this._loop.bind(this);
    this._raf = requestAnimationFrame(this._loop);
  }

  Visor.prototype._ligaToque = function () {
    var self = this, sx = 0, ativo = false, giro = 0, vel = 0;
    this.canvas.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; ativo = true; vel = 0; self.el.classList.add('tocado');
    }, { passive: true });
    this.canvas.addEventListener('touchmove', function (e) {
      if (!ativo || e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - sx; sx = e.touches[0].clientX;
      giro += dx * 0.008; vel = dx * 0.008;
      self.grupo.rotation.y = Math.max(-0.9, Math.min(0.9, giro));
    }, { passive: true });
    window.addEventListener('touchend', function () { ativo = false; }, { passive: true });
    var baixo = false;
    this.canvas.addEventListener('mousedown', function (e) { baixo = true; sx = e.clientX; self.el.classList.add('tocado'); });
    window.addEventListener('mousemove', function (e) {
      if (!baixo) return;
      var dx = e.clientX - sx; sx = e.clientX;
      giro += dx * 0.007;
      self.grupo.rotation.y = Math.max(-0.9, Math.min(0.9, giro));
    });
    window.addEventListener('mouseup', function () { baixo = false; });
    this._giroManual = true;
  };

  Visor.prototype.setProduto = function (produto) {
    if (!produto || !produto.img) return this;
    var self = this, token = ++this.tokenTex;
    this.texLoader.load(produto.img, function (tex) {
      if (self.tokenTex !== token) return;
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 4;
      var mat = self.frenteMesh.material;
      mat.map = tex;
      mat.opacity = 0; mat.transparent = true; mat.needsUpdate = true;
      self.el.classList.add('pronto');
      var t0 = performance.now();
      (function surge(now) {
        var p = Math.min(1, (now - t0) / 420);
        mat.opacity = p; mat.transparent = p < 1;
        if (p < 1) requestAnimationFrame(surge); else mat.needsUpdate = true;
      })(t0);
    }, undefined, function () {
      self.el.classList.add('pronto');
      console.warn('[tecido] nao carregou a imagem: ' + produto.img);
    });
    return this;
  };

  Visor.prototype.redimensiona = function () {
    var w = Math.round(this.el.clientWidth), h = Math.round(this.el.clientHeight);
    if (w < 2 || h < 2) return;
    if (w === this._w && h === this._h) return;
    this._w = w; this._h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  Visor.prototype._loop = function (agora) {
    this._raf = requestAnimationFrame(this._loop);
    if (this.pausado || !this.visivel) return;
    if (!this._w) this.redimensiona();

    if (this.controles) this.controles.update();

    if (!REDUZIDO) {
      this.tempo = agora * 0.00055;
      this._ondula(this.frenteMesh.geometry, this.tempo);
      this._ondula(this.versoMesh.geometry, this.tempo + 3.1);
    }

    this.renderer.render(this.scene, this.camera);
  };

  Visor.prototype._ondula = function (geo, t) {
    var pos = geo.attributes.position, base = geo.userData.zBase;
    if (!base) return;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i);
      var onda = Math.sin(t + x * 1.6 + y * 0.6) * 0.006;
      pos.setZ(i, base[i] + onda);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  };

  Visor.prototype.dispose = function () {
    cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this.onResize);
    if (this.io) this.io.disconnect();
    if (this.ro) this.ro.disconnect();
    if (this.controles) this.controles.dispose();
    this.renderer.dispose();
  };

  return {
    suportado: SUPORTADO,
    criar: function (el, opts) { return SUPORTADO ? new Visor(el, opts) : null; }
  };
})();
