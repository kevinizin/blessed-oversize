# Blessed Oversize — site (esboço navegável)

Site para **@blessed.oversize** (Manaus/AM) — streetwear cristão, camisetas oversized
premium e bonés com propósito. Visual "catedral no escuro": preto, dourado e vermelho
tirados do próprio material da marca, com um retalho de tecido em 3D e uma cruz de
partículas que se monta ao rolar a página.

> **Pagamento online está desativado de propósito.** O botão "Fechar pedido" monta o
> carrinho e manda pronto pro WhatsApp. É um esboço.

---

## Como abrir

Dois cliques em **`index.html`** — não precisa de servidor nem internet (só as fontes do
Google carregam da web; sem elas o site cai na fonte do sistema).

Pra testar como se estivesse publicado:

```bash
python -m http.server 8898
```

E abrir `http://localhost:8898`.

---

## Antes de publicar (importante)

- [ ] **Número do WhatsApp** — hoje o site usa o link curto do perfil
      (`wa.me/message/...`), que **não recebe a mensagem pronta automaticamente**.
      Preencha `BLESSED_WHATS` em `assets/js/produtos.js` (linha 15) com o número
      completo (ex.: `'5592999999999'`) para o pedido chegar redigido de verdade.
- [ ] **Preços** — os valores em `produtos.js` são estimativas de mercado pro streetwear
      cristão, não a sua tabela real.
- [ ] **Depoimentos** — os 3 em "Família Blessed" são inventados (por isso o selo
      "exemplos" ao lado do título). Troque pelos prints reais dos destaques
      "Clientes" e "Feedback" do Instagram.
- [ ] **Fotos** — as peças usam os recortes que consegui tirar do feed público. Fotos em
      estúdio, com fundo neutro e o produto centralizado, deixam tudo mais nítido —
      principalmente no visualizador 3D da seção "A peça".

---

## O que tem no site

| Seção | O que faz |
|---|---|
| **Hero** | Foto de capa em tom noturno, título com entrada animada |
| **Manifesto** | Versículo de abertura (1 Coríntios 10:31) — o "porquê" da marca |
| **Coleção** | Catálogo com filtro por categoria (camisetas, bonés, kits) |
| **A peça** | Retalho de tecido em 3D com a estampa real — arrasta e gira, sente a dobra do pano |
| **Cruz de partículas** | Poeira dourada que se organiza em cruz ao rolar até a seção |
| **Monte seu kit** | Escolhe 1 camiseta + 1 boné → R$ 139,90 |
| **Tamanhos** | Tabela de medidas + atalho pro WhatsApp tirar dúvida |
| **Família Blessed** | Depoimentos + bloco de eventos (Fruto Fiel / GAPA) |
| **Sacola** | Carrinho com tamanho por peça, salva no navegador, monta o pedido pro WhatsApp |

Responsivo (desktop, tablet, celular) e respeita `prefers-reduced-motion`.

---

## Como editar

### Produtos, preços e textos
Mexa **só** em `assets/js/produtos.js`. Cada peça:

```js
{
  id: 'shalom',                    // único, sem espaço
  nome: 'Shalom',
  linha: 'Boné Aba Curva',
  cat: 'bones',                    // camisetas | bones | kits
  cor: 'Preto',
  preco: 74.90,
  de: 94.90,                       // preço "de" riscado (opcional)
  img: 'assets/produtos/bone-shalom.jpg',
  tag: 'Poucas unidades',          // selo do card (opcional)
  destaque: true,                  // aparece em destaque (uso futuro)
  versiculo: 'Números 6:26',
  frase: 'Shalom — paz.',
  sobre: 'Texto maior, mostrado na ficha do produto.',
  detalhes: ['Item 1', 'Item 2']   // lista de specs na ficha
}
```

### Trocar fotos
Troque o arquivo em `assets/produtos/` mantendo o mesmo nome, ou aponte `img` para um
novo caminho. Fotos verticais (proporção 4:5), com o produto centralizado, funcionam
melhor tanto no card quanto no visualizador 3D.

### Contato
O WhatsApp aparece em vários lugares — tudo controlado por duas constantes no topo de
`assets/js/produtos.js`:

```js
const BLESSED_WHATS = '';                                  // preencha para pedido pronto
const BLESSED_LINK = 'https://wa.me/message/KBTWQSAB7N3SM1'; // link curto atual (reserva)
```

### Depoimentos
`BLESSED_FEEDBACKS` em `produtos.js` — troque pelos reais antes de divulgar.

### Tirar o selo "exemplos"
Depois de trocar os depoimentos, apague `<i class="marca-ex">exemplos</i>` em
`index.html`, na seção "Família Blessed".

---

## Sobre os efeitos

- **Fundo** (`assets/js/luz.js`) — shader WebGL de dois feixes de luz cruzando o breu,
  com poeira em suspensão. Leve, sem bibliotecas.
- **Tecido 3D** (`assets/js/tecido.js`) — Three.js r128 (vendorizado, sem CDN). Um plano
  com dobra de pano aplicada nos vértices, textura sendo a foto real do produto, luz de
  "vitral" (dourado + vermelho). Arraste horizontal gira o tecido.
- **Cruz de partículas** (`assets/js/cruz.js`) — canvas 2D puro, sem Three.js. As
  partículas nascem espalhadas e se organizam em cruz quando a seção entra na tela.

Quer trocar a peça em destaque no visualizador 3D? Em `assets/js/main.js`, procure por
`tecidoPadrao` — está fixado em `'my-hope'` (fundo neutro, fica mais nítido).

---

## Estrutura

```
blessed-oversize/
├─ index.html
├─ assets/
│  ├─ css/style.css          ← todo o visual
│  ├─ js/produtos.js         ← catálogo, WhatsApp, depoimentos (edite aqui)
│  ├─ js/luz.js              ← fundo (shader WebGL)
│  ├─ js/tecido.js           ← visualizador 3D do tecido
│  ├─ js/cruz.js             ← cruz de partículas
│  ├─ js/main.js             ← interface, sacola, filtros, kit
│  ├─ produtos/              ← fotos recortadas dos produtos
│  ├─ fotos/                 ← fotos originais do Instagram (fonte dos recortes)
│  └─ vendor/                ← Three.js r128 + OrbitControls (local, sem CDN)
└─ README.md
```
