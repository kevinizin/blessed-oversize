/* ══════════════════════════════════════════════════════════
   BLESSED OVERSIZE — base da loja
   ──────────────────────────────────────────────────────────
   Mexa SÓ neste arquivo para trocar peça, preço ou texto.
   • preco / de ....... número puro, em reais
   • cat .............. camisetas | bones | kits
   • img .............. foto em assets/produtos/
   • versiculo ........ a referência que dá nome à peça
   ══════════════════════════════════════════════════════════ */

/* ⚠️ COLOQUE O NÚMERO DO WHATSAPP AQUI (só números, com 55 e DDD).
   Com o número preenchido, o pedido vai pronto na conversa.
   Vazio, o site copia o pedido e abre o link curto do perfil.      */
const BLESSED_WHATS = '';                                  // ex.: '5592999999999'
const BLESSED_LINK = 'https://wa.me/message/KBTWQSAB7N3SM1';
const BLESSED_INSTA = 'https://instagram.com/blessed.oversize';

const BLESSED_PRODUTOS = [
  {
    id: 'best-friend',
    nome: 'Jesus Is My Best Friend',
    linha: 'Camiseta Oversized',
    cat: 'camisetas',
    cor: 'Preto',
    preco: 99.90, de: 129.90,
    img: 'assets/produtos/camisa-best-friend.jpg',
    tag: 'Carro-chefe',
    destaque: true,
    versiculo: 'João 15:15',
    frase: 'Já não vos chamo servos… mas amigos.',
    sobre: 'Malha premium 100% algodão penteado 30.1, modelagem oversized de verdade — ombro caído, corpo largo, caimento que fica bom em pé e sentado. Estampa em silk de alta durabilidade nas costas.',
    detalhes: ['Algodão penteado 30.1 premium', 'Modelagem oversized (ombro caído)', 'Silk de alta durabilidade', 'Gola canelada reforçada']
  },
  {
    id: 'my-hope',
    nome: 'My Hope Is In Jesus',
    linha: 'Camiseta Oversized',
    cat: 'camisetas',
    cor: 'Off-white',
    preco: 109.90, de: 139.90,
    img: 'assets/produtos/camisa-leao.jpg',
    tag: 'Estampa exclusiva',
    destaque: true,
    versiculo: 'Salmos 39:7',
    frase: 'A minha esperança está em ti.',
    sobre: 'A peça mais colorida da casa. Leão de Judá em estampa grande nas costas, impressa em cores altas que não craquelam na lavagem. O off-white puxa o contraste da arte.',
    detalhes: ['Estampa grande nas costas', 'Cores de alta cobertura', 'Algodão penteado 30.1 premium', 'Modelagem oversized']
  },
  {
    id: 'devocao',
    nome: 'Devoção',
    linha: 'Camiseta Oversized',
    cat: 'camisetas',
    cor: 'Preto / Vermelho',
    preco: 109.90, de: 139.90,
    img: 'assets/produtos/camisa-devocao.jpg',
    tag: 'Pai & Filho',
    destaque: true,
    versiculo: 'Provérbios 22:6',
    frase: 'Ensina a criança no caminho em que deve andar.',
    sobre: 'A peça que virou tradição entre pai e filho aqui em Manaus. Estampa vermelha sobre preto, com versículo aplicado. Tem no tamanho adulto e infantil — dá pra fechar a dupla.',
    detalhes: ['Versão adulta e infantil', 'Estampa vermelha sobre preto', 'Algodão penteado 30.1 premium', 'Modelagem oversized']
  },
  {
    id: 'proverbios',
    nome: 'Provérbios 4:23',
    linha: 'Camiseta Oversized',
    cat: 'camisetas',
    cor: 'Preto',
    preco: 99.90,
    img: 'assets/produtos/camisa-salmo.jpg',
    versiculo: 'Provérbios 4:23',
    frase: 'Sobre tudo o que se deve guardar, guarda o teu coração.',
    sobre: 'Minimalista de propósito: só a referência no peito, em letra fina. É a peça que combina com tudo e não grita — mas quem sabe, entende.',
    detalhes: ['Estampa discreta no peito', 'Algodão penteado 30.1 premium', 'Modelagem oversized', 'Vai bem com qualquer calça']
  },
  {
    id: 'kit-pais',
    nome: 'Kit Camisa + Boné',
    linha: 'Monte o seu',
    cat: 'kits',
    cor: 'Você escolhe',
    preco: 139.90, de: 174.80,
    img: 'assets/produtos/kit-pais.jpg',
    tag: 'Mais pedido',
    destaque: true,
    versiculo: 'Eclesiastes 4:12',
    frase: 'O cordão de três dobras não se quebra depressa.',
    sobre: 'Escolhe uma camiseta, escolhe um boné, e o kit sai por R$ 139,90 — economia de R$ 34,90. É o presente que a gente mais entrega, principalmente em Dia dos Pais.',
    detalhes: ['1 camiseta oversized + 1 boné', 'Você escolhe as duas peças', 'Economia de R$ 34,90', 'Sai embalado para presente']
  },
  {
    id: 'shalom',
    nome: 'Shalom',
    linha: 'Boné Aba Curva',
    cat: 'bones',
    cor: 'Preto',
    preco: 74.90, de: 94.90,
    img: 'assets/produtos/bone-shalom.jpg',
    destaque: true,
    versiculo: 'Números 6:26',
    frase: 'Shalom /sha·lom/ — paz.',
    sobre: 'Aba curva com acabamento matelassê, bordado alto em relevo e forro estampado por dentro. O boné que mais sai — e o que mais aguenta uso.',
    detalhes: ['Bordado alto em relevo', 'Aba curva matelassê', 'Forro estampado interno', 'Fecho ajustável em metal']
  },
  {
    id: 'jireh',
    nome: 'Jireh',
    linha: 'Boné Aba Curva',
    cat: 'bones',
    cor: 'Azul marinho',
    preco: 74.90, de: 94.90,
    img: 'assets/produtos/bone-jireh.jpg',
    versiculo: 'Gênesis 22:14',
    frase: 'Jireh /jih·reh/ — o Senhor proverá.',
    sobre: 'Azul marinho fechado com bordado branco. É o mais sóbrio da linha, o que mais combina com look de trabalho e igreja no mesmo dia.',
    detalhes: ['Bordado branco em relevo', 'Aba curva estruturada', 'Forro estampado interno', 'Fecho ajustável em metal']
  },
  {
    id: '70x7-bege',
    nome: '70 x 7',
    linha: 'Boné Aba Curva',
    cat: 'bones',
    cor: 'Bege',
    preco: 69.90, de: 89.90,
    img: 'assets/produtos/bone-70x7-bege.jpg',
    versiculo: 'Mateus 18:22',
    frase: 'Não te digo até sete, mas até setenta vezes sete.',
    sobre: 'O bege é o coringa do guarda-roupa. Bordado branco, forro estampado e aquela pegada clean que valoriza peça preta.',
    detalhes: ['Bordado branco em relevo', 'Forro estampado interno', 'Aba curva estruturada', 'Fecho ajustável em metal']
  },
  {
    id: '70x7-preto',
    nome: '70 x 7',
    linha: 'Boné Aba Curva',
    cat: 'bones',
    cor: 'Preto',
    preco: 69.90, de: 89.90,
    img: 'assets/produtos/bone-70x7-preto.jpg',
    versiculo: 'Mateus 18:22',
    frase: 'Não te digo até sete, mas até setenta vezes sete.',
    sobre: 'Preto no preto, bordado branco. Se é pra escolher um só, é esse — não erra com nenhum look.',
    detalhes: ['Bordado branco em relevo', 'Forro estampado interno', 'Aba curva estruturada', 'Fecho ajustável em metal']
  },
  {
    id: '70x7-vermelho',
    nome: '70 x 7',
    linha: 'Boné Aba Curva',
    cat: 'bones',
    cor: 'Vermelho',
    preco: 69.90, de: 89.90,
    img: 'assets/produtos/bone-70x7-vermelho.jpg',
    tag: 'Poucas unidades',
    versiculo: 'Mateus 18:22',
    frase: 'Não te digo até sete, mas até setenta vezes sete.',
    sobre: 'Pra quem quer ser visto. Vermelho fechado com bordado branco — é o que mais some das grades.',
    detalhes: ['Bordado branco em relevo', 'Forro estampado interno', 'Aba curva estruturada', 'Fecho ajustável em metal']
  },
  {
    id: 'cruz-leao',
    nome: 'Cruz do Leão',
    linha: 'Boné Aba Curva',
    cat: 'bones',
    cor: 'Preto',
    preco: 79.90, de: 99.90,
    img: 'assets/produtos/bone-cruz.jpg',
    versiculo: 'Apocalipse 5:5',
    frase: 'Eis que o Leão da tribo de Judá venceu.',
    sobre: 'Patch bordado da cruz com o Leão de Judá aplicado na frente, aba em couro sintético. É a peça de acabamento mais trabalhado da linha.',
    detalhes: ['Patch bordado aplicado', 'Aba em couro sintético', 'Forro estampado interno', 'Fecho ajustável em metal']
  }
];

/* Frases do letreiro */
const BLESSED_MARQUEE = ['VESTINDO A GRAÇA', 'FÉ', 'ESTILO', 'PROPÓSITO', 'OVERSIZED PREMIUM', 'MANAUS · AM'];

/* ⚠️ DEPOIMENTOS DE EXEMPLO — troque pelos prints reais dos destaques
   "Clientes" e "Feedback" do Instagram antes de divulgar.            */
const BLESSED_FEEDBACKS = [
  { n: 'Lucas M.', l: 'Manaus · Cidade Nova', t: 'A malha é grossa de verdade, não é aquela camisa fininha que amassa. Lavei várias vezes e a estampa não saiu.' },
  { n: 'Ana Beatriz', l: 'Manaus · Ponta Negra', t: 'Comprei o kit pro meu pai no Dia dos Pais. Ele usou pra ir na igreja e todo mundo perguntou onde comprou.' },
  { n: 'Pr. Everton', l: 'Manaus · Zona Norte', t: 'Fechamos camisas pro ministério de jovens. Atendimento paciente, entregou no prazo e a galera amou o caimento.' }
];
