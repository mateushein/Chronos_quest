const ASSETS_HEROIS = {
  ladino: {
    icone: 'assets/herois/ladino-icone-parado.jfif',
    batalha: 'assets/herois/ladino-embatalha.jfif'
  },
  guerreiro: {
    icone: 'assets/herois/guerreiro-icone.jfif',
    batalha: 'assets/herois/guerreiro-embatalha.jfif'
  },
  paladino: {
    icone: 'assets/herois/paladino-icone.jfif',
    batalha: 'assets/herois/paladino-embatalha.jfif'
  }
};

const IMAGENS_INIMIGOS = {
  "Eco de Aço": "assets/inimigos/eco_de_aço.jfif",
  "Sombra Espectral": "assets/inimigos/sombra_espectral.jfif",
  "Guardião das Ruínas": "assets/inimigos/guardiao_das_ruinas.jfif",
  "Livro Voador Mal-editor": "assets/inimigos/livro_voador.webp",
  "Golem de Tinta": "assets/inimigos/golem_de_tinta.jfif",
  "Arquivista Corrompido": "assets/inimigos/arquivista_corrompido.jpg",
  "Centrifuga Raivosa": "assets/inimigos/centrifuga_raivosa.webp",
  "Autômato de Defesa": "assets/inimigos/automato_de_defesa.jpg",
  "Chronos Prime (O Senhor do Tempo)": "assets/inimigos/Chronos_prime.jpg",
  "Reator Ômega (A Singularidade)": "assets/inimigos/radioativo.jpg"
};

const IMAGEM_LOJA = "assets/site_images/loja.jpg";
const IMAGEM_PUZZLE = "assets/site_images/puzzle.png";

const ITENS_COMUNS = [
  { id: 'colete', nome: 'Colete de Couro', desc: '60% negar status', preco: 35 },
  { id: 'vampirismo', nome: 'Maldição Vampírica', desc: '-45% HP Max, cura 50% dano', preco: 40 },
  { id: 'anel_vento', nome: 'Anel do Vento', desc: '15% esquiva', preco: 30 },
  { id: 'pedra_amolar', nome: 'Pedra de Amolar', desc: '+5 Atk Base', preco: 35 },
  { id: 'incenso', nome: 'Incenso Místico', desc: '10% inimigo perder turno', preco: 25 },
  { id: 'd20', nome: 'Dado D20', desc: 'RNG dano 1 a 20', preco: 45 },
  { id: 'armadura_polida', nome: 'Armadura Polida', desc: '+30% HP Max', preco: 45 },
  { id: 'arsenal_armas', nome: 'Arsenal de Armas', desc: 'Alterna postura/turno', preco: 65 }
];

const ITENS_BOSS = [
  { id: 'manopla_zeus', nome: 'Manopla de Zeus', desc: '3x dano, sem cura' },
  { id: 'radioatividade', nome: 'Radioatividade Engarrafada', desc: 'Explodir 1x/batalha' },
  { id: 'coroa_espinhos', nome: 'Coroa de Espinhos', desc: 'Reflete 4% dano' }
];

const dadosInimigos = {
  ruinasAbandonadas: [
    {
      nome: "Eco de Aço",
      vida: 25,
      ataques: [
        { nome: "Investida Ferruginosa", tipo: "dano", valor: 7 },
        { nome: "Corte Corrosivo", tipo: "status", valor: 4 }
      ]
    },
    {
      nome: "Sombra Espectral",
      vida: 30,
      ataques: [
        { nome: "Toque Gelido", tipo: "dano", valor: 5 },
        { nome: "Véu Sombrio", tipo: "protecao", valor: 0 }
      ]
    },
    {
      idBoss: "mapa1",
      nome: "Guardião das Ruínas",
      vida: 60,
      ataques: [
        { nome: "Esmagamento Tectônico", tipo: "dano", valor: 13 },
        { nome: "Pulso Temporal", tipo: "especial_tempo", valor: 30 }
      ]
    }
  ],
  bibliotecaPrincipal: [
    {
      nome: "Livro Voador Mal-editor",
      vida: 45,
      ataques: [
        { nome: "Páginas Cortantes", tipo: "dano", valor: 10 },
        { nome: "Feitiço Menor", tipo: "status", valor: 5 }
      ]
    },
    {
      nome: "Golem de Tinta",
      vida: 60,
      ataques: [
        { nome: "Soco Pegajoso", tipo: "dano", valor: 13 },
        { nome: "Escudo de Tinta", tipo: "protecao", valor: 0 }
      ]
    },
    {
      idBoss: "mapa2",
      nome: "Arquivista Corrompido",
      vida: 250,
      ataques: [
        { nome: "Decretação Arcana", tipo: "dano", valor: 2 },
        { nome: "Distorção Temporal", tipo: "especial_tempo", valor: 45 }
      ]
    }
  ],
  lavanderiaPossuida: [
    {
      nome: "Centrifuga Raivosa",
      vida: 60,
      ataques: [
        { nome: "Impacto Giratório", tipo: "dano", valor: 14 },
        { nome: "Espuma Tóxica", tipo: "status", valor: 6 }
      ]
    }
  ],
  nucleoMecanismo: [
    {
      nome: "Autômato de Defesa",
      vida: 100,
      ataques: [
        { nome: "Laser de Plasma", tipo: "dano", valor: 5 },
        { nome: "Campo de Força", tipo: "protecao", valor: 0 }
      ]
    },
    {
      idBoss: "bossFinalA",
      nome: "Chronos Prime (O Senhor do Tempo)",
      vida: 150,
      ataques: [
        { nome: "Colapso Temporal", tipo: "dano", valor: 20 },
        { nome: "Apagão de Relógio", tipo: "especial_tempo", valor: 90 },
        { nome: "Esfera de Antimatéria", tipo: "status", valor: 10 }
      ]
    },
    {
      idBoss: "bossFinalB",
      nome: "Reator Ômega (A Singularidade)",
      vida: 200,
      ataques: [
        { nome: "Sobrecarga Nuclear", tipo: "dano", valor: 10 },
        { nome: "Onda de Radiação", tipo: "status", valor: 12 },
        { nome: "Pulso Eletromagnético", tipo: "especial_tempo", valor: 60 }
      ]
    }
  ]
};

class Personagem {
  constructor(nome, classe = 'guerreiro') {
    this.nome = nome;
    this.classe = classe.toLowerCase();

    if (this.classe === 'ladino') {
      this.vidaMax = 60;
      this.vida = 60;
      this.ataqueBase = 35;
      this.nomeClasse = "Ladino";
    } else if (this.classe === 'paladino') {
      this.vidaMax = 100;
      this.vida = 100;
      this.ataqueBase = 20;
      this.nomeClasse = "Paladino";
    } else {
      this.vidaMax = 80;
      this.vida = 80;
      this.ataqueBase = 25;
      this.nomeClasse = "Guerreiro";
    }

    this.manaMax = 50;
    this.mana = 50;
    this.pocoes = 2;
    this.ouro = 0;
    this.xp = 0;
    this.nivel = 1;
    this.itens = [];

    this.buffDanoExtra = 0;
    this.buffReducaoMana = false;
    this.batalhasBuffRestantes = 0;
    this.explodiuNestaBatalha = false;
    this.posturaArsenal = '';

    this.defendendo = false;
    this.refletirAtivo = false;
    this.bonusPoderTurnos = 0;
    this.fraquezaInimigoTurnos = 0;
    this.statusDanoTurno = 0;
    this.statusTurnosRestantes = 0;
  }

  temItem(idItem) {
    return this.itens.some(i => i.id === idItem);
  }

  atacar(inimigo) {
    const maxRng = this.temItem('d20') ? 20 : 9;
    const rng = Math.floor(Math.random() * maxRng) + 1;

    let danoBase = this.ataqueBase + rng;
    if (this.bonusPoderTurnos > 0) danoBase = Math.floor(danoBase * 1.5);
    if (this.buffDanoExtra > 0) danoBase += this.buffDanoExtra;
    if (this.temItem('pedra_amolar')) danoBase += 5;
    if (this.temItem('arsenal_armas') && this.posturaArsenal === 'batalha') {
      danoBase = Math.floor(danoBase * 1.20);
    }
    if (this.temItem('manopla_zeus')) {
      danoBase *= 3;
    }
    if (inimigo.protecaoAtiva) {
      danoBase = Math.floor(danoBase * 0.6);
      inimigo.protecaoAtiva = false;
    }

    inimigo.receberDano(danoBase);

    if (this.temItem('vampirismo') && !this.temItem('manopla_zeus')) {
      const curaVamp = Math.floor(danoBase * 0.5);
      this.vida = Math.min(this.vidaMax, this.vida + curaVamp);
    }

    return `Você atacou e causou ${danoBase} de dano!`;
  }

  explodirRadioatividade(inimigo) {
    if (!this.temItem('radioatividade') || this.explodiuNestaBatalha) return null;
    this.explodiuNestaBatalha = true;
    const danoSelf = Math.floor(this.vidaMax * 0.3);
    const danoCausado = this.ataqueBase * 2;
    this.vida = Math.max(0, this.vida - danoSelf);
    inimigo.receberDano(danoCausado);
    return `Explosão Atômica: -${danoSelf} HP e ${danoCausado} de dano!`;
  }

  receberDano(dano, atacante = null) {
    if (this.temItem('anel_vento') && Math.random() <= 0.15) {
      return `Esquivou com o Anel do Vento!`;
    }

    let danoFinal = dano;
    if (this.temItem('arsenal_armas') && this.posturaArsenal === 'defesa') {
      danoFinal = Math.floor(danoFinal * 0.90);
    }
    if (atacante && atacante.fraquezaInimigoTurnos > 0) {
      danoFinal = Math.floor(danoFinal * 0.8);
    }
    if (this.defendendo) {
      danoFinal = Math.floor(danoFinal * 0.4);
    }
    if (this.refletirAtivo && atacante) {
      const refletido = Math.floor(danoFinal * 0.5);
      atacante.vida = Math.max(0, atacante.vida - refletido);
      this.refletirAtivo = false;
    }
    if (this.temItem('coroa_espinhos') && atacante) {
      const retaliacao = Math.max(1, Math.floor(danoFinal * 0.04));
      atacante.vida = Math.max(0, atacante.vida - retaliacao);
    }

    this.vida = Math.max(0, this.vida - danoFinal);
    return `Sofreu ${danoFinal} de dano!`;
  }

  usarPocao() {
    if (this.temItem('manopla_zeus')) return "Manopla de Zeus impede cura!";
    if (this.pocoes <= 0) return "Sem poções!";
    this.pocoes--;
    this.vida = Math.min(this.vidaMax, this.vida + 30);
    return `Poção usada (+30 HP).`;
  }

  curarPaladino() {
    if (this.temItem('manopla_zeus')) return "Manopla de Zeus impede cura!";
    const cura = Math.round(this.vidaMax * 0.15);
    this.vida = Math.min(this.vidaMax, this.vida + cura);
    return `Cura Sagrada (+${cura} HP).`;
  }

  aplicarEfeitoStatus(valorStatus) {
    if (this.temItem('colete') && Math.random() <= 0.60) return;
    this.statusDanoTurno = valorStatus;
    this.statusTurnosRestantes = 3;
  }

  adicionarItem(item) {
    this.itens.push(item);
    if (item.id === 'vampirismo') {
      this.vidaMax = Math.floor(this.vidaMax * 0.55);
      this.vida = Math.min(this.vida, this.vidaMax);
    }
    if (item.id === 'armadura_polida') {
      const extra = Math.round(this.vidaMax * 0.30);
      this.vidaMax += extra;
      this.vida += extra;
    }
  }

  ganharNivel() {
    this.nivel++;
  }

  atualizarEfeitos() {
    if (this.temItem('arsenal_armas')) {
      const posturas = ['batalha', 'defesa', 'cura'];
      this.posturaArsenal = posturas[Math.floor(Math.random() * posturas.length)];
      if (this.posturaArsenal === 'cura' && !this.temItem('manopla_zeus')) {
        this.vida = Math.min(this.vidaMax, this.vida + 10);
      }
    }
    if (this.bonusPoderTurnos > 0) this.bonusPoderTurnos--;
    if (this.fraquezaInimigoTurnos > 0) this.fraquezaInimigoTurnos--;
    if (this.statusTurnosRestantes > 0 && this.statusDanoTurno > 0) {
      this.vida = Math.max(0, this.vida - this.statusDanoTurno);
      this.statusTurnosRestantes--;
    }
    this.defendendo = false;
  }
}

class Inimigo {
  constructor(dadosInimigo, fatorEscala = 0, ehElite = false, ehBoss = false) {
    this.nomeBase = dadosInimigo.nome;
    this.nome = ehElite ? `[ELITE] ${dadosInimigo.nome}` : dadosInimigo.nome;
    this.ehElite = ehElite;
    this.ehBoss = ehBoss;

    let multiplicador = 1 + (fatorEscala * 0.08);
    if (ehElite) multiplicador *= 1.5;

    this.vidaMax = Math.round(dadosInimigo.vida * multiplicador);
    this.vida = this.vidaMax;
    this.listaAtaques = dadosInimigo.ataques.map(atk => ({
      ...atk,
      valor: atk.tipo === 'dano' || atk.tipo === 'status' ? Math.round(atk.valor * multiplicador) : atk.valor
    }));
    this.protecaoAtiva = false;
  }

  atacar(heroi, jogoGlobal) {
    if (heroi.temItem('incenso') && Math.random() <= 0.10) {
      return `${this.nome} perdeu o turno!`;
    }
    const rng = Math.floor(Math.random() * 9) + 1;
    const atk = this.listaAtaques[Math.floor(Math.random() * this.listaAtaques.length)];

    if (atk.tipo === 'dano') {
      const res = heroi.receberDano(atk.valor + rng, this);
      return `${this.nome} usou ${atk.nome}. ${res}`;
    } else if (atk.tipo === 'status') {
      heroi.aplicarEfeitoStatus(atk.valor);
      const res = heroi.receberDano(atk.valor, this);
      return `${this.nome} usou ${atk.nome} (Status). ${res}`;
    } else if (atk.tipo === 'protecao') {
      this.protecaoAtiva = true;
      return `${this.nome} ativou Proteção!`;
    } else if (atk.tipo === 'especial_tempo') {
      jogoGlobal.tempoRestante = Math.max(0, jogoGlobal.tempoRestante - atk.valor);
      return `${this.nome} usou ${atk.nome}! O relógio foi drenado em ${atk.valor} segundos.`;
    }
    return '';
  }

  receberDano(dano) {
    this.vida = Math.max(0, this.vida - dano);
  }
}

function sortearEventosEscolha(etapa, eventoAtualIndex, forcarCombate = false) {
  let nomeMapa = "";
  let chaveInimigos = null;

  if (etapa === 1) {
    nomeMapa = "Ruínas Abandonadas";
    chaveInimigos = "ruinasAbandonadas";
  } else if (etapa === 2) {
    const mapasEtapa2 = ["Biblioteca Principal", "Lavanderia Possuída"];
    nomeMapa = mapasEtapa2[Math.floor(Math.random() * mapasEtapa2.length)];
    chaveInimigos = nomeMapa === "Biblioteca Principal" ? "bibliotecaPrincipal" : "lavanderiaPossuida";
  } else if (etapa === 3) {
    nomeMapa = "Núcleo do Mecanismo";
    chaveInimigos = "nucleoMecanismo";
  }

  if (forcarCombate || (eventoAtualIndex === 0 && etapa === 1)) {
    return { tipo: 'unico', evento: { nome: nomeMapa, tipo: "combate", chaveInimigos, ehElite: false } };
  }
  if (eventoAtualIndex === 6) {
    return { tipo: 'unico', evento: { nome: nomeMapa, tipo: "loja", chaveInimigos } };
  }
  if (etapa === 1 && eventoAtualIndex === 9) {
    return { tipo: 'unico', evento: { nome: nomeMapa, tipo: "combate", chaveInimigos, ehBoss: true, tipoBoss: "mapa1" } };
  }
  if (etapa === 2 && eventoAtualIndex === 9) {
    return { tipo: 'unico', evento: { nome: nomeMapa, tipo: "combate", chaveInimigos, ehBoss: true, tipoBoss: "mapa2" } };
  }
  if (etapa === 3 && eventoAtualIndex === 9) {
    const bossFinalSorteado = Math.random() < 0.5 ? "bossFinalA" : "bossFinalB";
    return { tipo: 'unico', evento: { nome: nomeMapa, tipo: "combate", chaveInimigos, ehBoss: true, tipoBoss: bossFinalSorteado } };
  }

  const poolEventos = [
    { nome: nomeMapa, tipo: "combate", chaveInimigos, ehElite: false, desc: "Combate Comum" },
    { nome: nomeMapa, tipo: "puzzle", chaveInimigos, desc: "Terminal de Segurança" }
  ];

  if (jogo.fontesUsadasNoAndar < 2) {
    poolEventos.push({ nome: nomeMapa, tipo: "cura", chaveInimigos, desc: "Fonte de Cura (30% HP Max)" });
  }

  if (eventoAtualIndex >= 7) {
    poolEventos.push({ nome: nomeMapa, tipo: "combate", chaveInimigos, ehElite: true, desc: "Inimigo ELITE (Relíquia)" });
  }

  const embaralhados = [...poolEventos].sort(() => 0.5 - Math.random());
  return { tipo: 'escolha', opcoes: [embaralhados[0], embaralhados[1]] };
}

const jogo = {
  heroi: null,
  inimigoAtual: null,
  eventoAtualObj: null,
  etapaAtualMapa: 1,
  eventosConcluidosNoMapa: 0,
  combatesVencidosTotal: 0,
  tempoRestante: 600,
  timerInterval: null,
  fimDeJogo: false,
  fontesUsadasNoAndar: 0
};

function definirFeedback(texto) {
  document.getElementById('feedback-curto').textContent = texto;
}

function alternarModoVisual(modo, titulo = "", imagemSrc = "") {
  const containerImg = document.getElementById('container-evento-img');
  const spriteInimigo = document.getElementById('sprite-inimigo');
  const nomeInimigo = document.getElementById('nome-inimigo');
  const barraVida = document.getElementById('barra-vida-inimigo');
  const textoVida = document.getElementById('texto-vida-inimigo');

  if (modo === 'batalha') {
    containerImg.classList.add('oculto');
    spriteInimigo.classList.remove('oculto');
  } else {
    containerImg.classList.remove('oculto');
    spriteInimigo.classList.add('oculto');
    document.getElementById('img-evento-especial').src = imagemSrc;
    nomeInimigo.textContent = titulo;
    barraVida.style.width = '100%';
    textoVida.textContent = 'EVENTO';
  }
}

function atualizarHUD() {
  const h = jogo.heroi;
  if (!h) return;

  document.getElementById('hud-nome').textContent = h.nome;
  document.getElementById('hud-nivel').textContent = `NV ${h.nivel}`;

  const pctVida = Math.max(0, (h.vida / h.vidaMax) * 100);
  document.getElementById('barra-vida-heroi').style.width = `${pctVida}%`;
  document.getElementById('texto-vida-heroi').textContent = `${h.vida}/${h.vidaMax}`;

  const pctMana = Math.max(0, (h.mana / h.manaMax) * 100);
  document.getElementById('barra-mana-heroi').style.width = `${pctMana}%`;
  document.getElementById('texto-mana-heroi').textContent = `${h.mana}/${h.manaMax}`;

  const min = Math.floor(jogo.tempoRestante / 60).toString().padStart(2, '0');
  const seg = (jogo.tempoRestante % 60).toString().padStart(2, '0');
  document.getElementById('hud-tempo').textContent = `${min}:${seg}`;
  document.getElementById('hud-etapa').textContent = `${jogo.etapaAtualMapa} - ${jogo.eventosConcluidosNoMapa + 1}/10`;
  document.getElementById('hud-ouro').textContent = h.ouro;
  document.getElementById('hud-pocoes').textContent = `${h.pocoes}/2`;

  const itensDiv = document.getElementById('hud-itens');
  itensDiv.innerHTML = h.itens.map(i => `<span class="item-badge">${i.nome}</span>`).join('');

  const tagPostura = document.getElementById('tag-postura');
  if (h.temItem('arsenal_armas') && h.posturaArsenal) {
    tagPostura.classList.remove('oculto');
    tagPostura.textContent = `POSTURA: ${h.posturaArsenal.toUpperCase()}`;
  } else {
    tagPostura.classList.add('oculto');
  }

  if (jogo.inimigoAtual) {
    const ini = jogo.inimigoAtual;
    document.getElementById('nome-inimigo').textContent = ini.nome;
    const pctIni = Math.max(0, (ini.vida / ini.vidaMax) * 100);
    document.getElementById('barra-vida-inimigo').style.width = `${pctIni}%`;
    document.getElementById('texto-vida-inimigo').textContent = `${ini.vida}/${ini.vidaMax}`;
    document.getElementById('sprite-inimigo').src = IMAGENS_INIMIGOS[ini.nomeBase] || IMAGEM_LOJA;
  }
}

function iniciarTimer() {
  if (jogo.timerInterval) clearInterval(jogo.timerInterval);
  jogo.timerInterval = setInterval(() => {
    if (jogo.fimDeJogo) {
      clearInterval(jogo.timerInterval);
      return;
    }
    jogo.tempoRestante--;
    atualizarHUD();
    if (jogo.tempoRestante <= 0) {
      encerrarJogo("TEMPO ESGOTADO! O Reator Ômega detonou.");
    }
  }, 1000);
}

function iniciarJogo(classe) {
  const nomeInput = document.getElementById('input-nome').value.trim();
  const nomeFinal = nomeInput || "Operador";

  jogo.heroi = new Personagem(nomeFinal, classe);
  document.getElementById('hud-heroi-icone').src = ASSETS_HEROIS[classe].icone;
  document.getElementById('sprite-heroi-batalha').src = ASSETS_HEROIS[classe].batalha;

  document.getElementById('tela-selecao').classList.add('oculto');
  document.getElementById('tela-arena').classList.remove('oculto');

  atualizarHUD();
  iniciarTimer();
  processarProximoEvento();
}

function renderizarBotoes(lista) {
  const painel = document.getElementById('painel-acoes');
  painel.innerHTML = '';
  lista.forEach(btn => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'btn-acao';
    el.innerHTML = `${btn.titulo}${btn.sub ? `<small>${btn.sub}</small>` : ''}`;
    el.onclick = btn.acao;
    painel.appendChild(el);
  });
}

function processarProximoEvento() {
  if (jogo.eventosConcluidosNoMapa >= 10) {
    jogo.etapaAtualMapa++;
    jogo.eventosConcluidosNoMapa = 0;
    jogo.fontesUsadasNoAndar = 0;

    if (jogo.etapaAtualMapa > 3) {
      const score = (jogo.heroi.pocoes * 400) + jogo.heroi.vida;
      encerrarJogo(`VITÓRIA! Reator desativado. Pontuação: ${score}`);
      return;
    }
  }

  const res = sortearEventosEscolha(jogo.etapaAtualMapa, jogo.eventosConcluidosNoMapa, jogo.eventosConcluidosNoMapa === 0);

  if (res.tipo === 'unico') {
    executarEvento(res.evento);
  } else {
    jogo.inimigoAtual = null;
    alternarModoVisual('evento', 'PRÓXIMO SETOR', IMAGEM_PUZZLE);
    
    document.getElementById('nome-inimigo').textContent = "PRÓXIMO SETOR";
    document.getElementById('barra-vida-inimigo').style.width = '100%';
    document.getElementById('texto-vida-inimigo').textContent = 'ROTA';

    definirFeedback(`Setor ${jogo.etapaAtualMapa} — Escolha o próximo caminho:`);
    renderizarBotoes([
      { titulo: res.opcoes[0].tipo.toUpperCase(), sub: res.opcoes[0].desc, acao: () => executarEvento(res.opcoes[0]) },
      { titulo: res.opcoes[1].tipo.toUpperCase(), sub: res.opcoes[1].desc, acao: () => executarEvento(res.opcoes[1]) }
    ]);
    atualizarHUD();
  }
}

function executarEvento(ev) {
  jogo.eventoAtualObj = ev;

  if (ev.tipo === 'cura') {
    jogo.fontesUsadasNoAndar++;
    const curaCalculada = Math.round(jogo.heroi.vidaMax * 0.30);
    jogo.heroi.vida = Math.min(jogo.heroi.vidaMax, jogo.heroi.vida + curaCalculada);
    
    alternarModoVisual('batalha');
    definirFeedback(`Fonte de restauração (${jogo.fontesUsadasNoAndar}/2): +${curaCalculada} HP.`);
    jogo.eventosConcluidosNoMapa++;
    atualizarHUD();
    renderizarBotoes([{ titulo: 'CONTINUAR', acao: processarProximoEvento }]);
    return;
  }

  if (ev.tipo === 'puzzle') {
    alternarModoVisual('evento', 'TERMINAL DE SEGURANÇA', IMAGEM_PUZZLE);
    definirFeedback("Terminal bloqueado: escolha um protocolo.");
    const boa = Math.random() < 0.5 ? 1 : 2;

    const resolver = (escolha) => {
      if (escolha === boa) {
        jogo.heroi.mana = Math.min(jogo.heroi.manaMax, jogo.heroi.mana + 20);
        jogo.heroi.ouro += 10;
        definirFeedback("Acesso liberado: +20 Mana e +10 Ouro.");
      } else {
        jogo.heroi.vida = Math.max(0, jogo.heroi.vida - 20);
        definirFeedback("Curto-circuito: -20 HP.");
      }
      atualizarHUD();
      if (jogo.heroi.vida <= 0) {
        encerrarJogo("DERROTA! Você caiu no terminal.");
        return;
      }
      jogo.eventosConcluidosNoMapa++;
      renderizarBotoes([{ titulo: 'CONTINUAR', acao: processarProximoEvento }]);
    };

    renderizarBotoes([
      { titulo: 'PROTOCOLO ALFA', sub: '50% chance', acao: () => resolver(1) },
      { titulo: 'PROTOCOLO BETA', sub: '50% chance', acao: () => resolver(2) }
    ]);
    return;
  }

  if (ev.tipo === 'loja') {
    alternarModoVisual('evento', 'LOJA DO CALABOUÇO', IMAGEM_LOJA);
    const disponiveis = ITENS_COMUNS.filter(i => !jogo.heroi.temItem(i.id));
    
    if (disponiveis.length === 0) {
      jogo.heroi.ganharNivel();
      definirFeedback(`Estoque esgotado: +1 Nível!`);
      jogo.eventosConcluidosNoMapa++;
      atualizarHUD();
      renderizarBotoes([{ titulo: 'CONTINUAR', acao: processarProximoEvento }]);
      return;
    }

    const vitrine = [...disponiveis].sort(() => 0.5 - Math.random()).slice(0, 2);
    const abrirLoja = () => {
      const botoesLoja = vitrine.map(item => ({
        titulo: `${item.nome} (${item.preco}G)`,
        sub: item.desc,
        acao: () => {
          if (jogo.heroi.temItem(item.id)) {
            definirFeedback(`Item já equipado.`);
          } else if (jogo.heroi.ouro >= item.preco) {
            jogo.heroi.ouro -= item.preco;
            jogo.heroi.adicionarItem(item);
            definirFeedback(`Equipado: ${item.nome}!`);
            atualizarHUD();
            abrirLoja();
          } else {
            definirFeedback(`Ouro insuficiente!`);
          }
        }
      }));
      botoesLoja.push({
        titulo: 'SAIR DA LOJA',
        sub: 'Avançar etapa',
        acao: () => {
          jogo.eventosConcluidosNoMapa++;
          processarProximoEvento();
        }
      });
      renderizarBotoes(botoesLoja);
    };

    definirFeedback(`Bem-vindo à Loja — Ouro: ${jogo.heroi.ouro}`);
    abrirLoja();
    return;
  }

  if (ev.tipo === 'combate') {
    alternarModoVisual('batalha');
    const lista = dadosInimigos[ev.chaveInimigos];
    let template;
    if (ev.ehBoss && ev.tipoBoss) {
      template = lista.find(e => e.idBoss === ev.tipoBoss) || lista[lista.length - 1];
    } else {
      const comuns = lista.filter(e => !e.idBoss);
      template = comuns[Math.floor(Math.random() * comuns.length)] || lista[0];
    }
    jogo.inimigoAtual = new Inimigo(template, jogo.combatesVencidosTotal, ev.ehElite, ev.ehBoss);
    jogo.heroi.explodiuNestaBatalha = false;
    definirFeedback(`${jogo.inimigoAtual.nome} surgiu!`);
    renderizarTurnoCombate();
  }
}

function renderizarTurnoCombate() {
  atualizarHUD();
  const botoes = [
    {
      titulo: '1. ATACAR',
      sub: `Base ${jogo.heroi.ataqueBase}`,
      acao: () => {
        const msg = jogo.heroi.atacar(jogo.inimigoAtual);
        finalizarAcaoJogador(msg);
      }
    },
    {
      titulo: '2. MAGIA',
      sub: `Mana ${jogo.heroi.mana}/${jogo.heroi.manaMax}`,
      acao: abrirMenuMagias
    },
    {
      titulo: '3. DEFENDER',
      sub: '-60% dano',
      acao: () => {
        jogo.heroi.defendendo = true;
        finalizarAcaoJogador(`Postura defensiva ativada.`);
      }
    },
    {
      titulo: '4. POÇÃO',
      sub: `+30 HP (${jogo.heroi.pocoes})`,
      acao: () => {
        const msg = jogo.heroi.usarPocao();
        finalizarAcaoJogador(msg);
      }
    }
  ];

  if (jogo.heroi.temItem('radioatividade')) {
    botoes.push({
      titulo: '5. EXPLODIR',
      sub: '1x/batalha',
      acao: () => {
        const msg = jogo.heroi.explodirRadioatividade(jogo.inimigoAtual);
        if (msg) finalizarAcaoJogador(msg);
        else definirFeedback(`Explosão já utilizada!`);
      }
    });
  }

  renderizarBotoes(botoes);
}

function abrirMenuMagias() {
  const h = jogo.heroi;
  const cRef = h.buffReducaoMana ? 10 : 20;
  const cOut = h.buffReducaoMana ? 5 : 10;
  const cCur = h.buffReducaoMana ? 10 : 15;

  const magias = [
    {
      titulo: `REFLETIR (${cRef} MP)`,
      sub: 'Devolve 50% dano',
      acao: () => {
        if (h.mana < cRef) return definirFeedback('Mana insuficiente!');
        h.mana -= cRef;
        h.refletirAtivo = true;
        finalizarAcaoJogador('Reflexão ativada!');
      }
    },
    {
      titulo: `BÔNUS (${cOut} MP)`,
      sub: '1.5x dano por 3 turnos',
      acao: () => {
        if (h.mana < cOut) return definirFeedback('Mana insuficiente!');
        h.mana -= cOut;
        h.bonusPoderTurnos = 3;
        finalizarAcaoJogador('Bônus de poder ativado!');
      }
    },
    {
      titulo: `FRAQUEZA (${cOut} MP)`,
      sub: '-20% dano inimigo',
      acao: () => {
        if (h.mana < cOut) return definirFeedback('Mana insuficiente!');
        h.mana -= cOut;
        h.fraquezaInimigoTurnos = 4;
        finalizarAcaoJogador('Fraqueza aplicada!');
      }
    }
  ];

  if (h.classe === 'paladino') {
    magias.push({
      titulo: `CURA SAGRADA (${cCur} MP)`,
      sub: '+15% HP Max',
      acao: () => {
        if (h.mana < cCur) return definirFeedback('Mana insuficiente!');
        h.mana -= cCur;
        const msg = h.curarPaladino();
        finalizarAcaoJogador(msg);
      }
    });
  }

  magias.push({ titulo: 'VOLTAR', sub: 'Ações', acao: renderizarTurnoCombate });
  renderizarBotoes(magias);
}

function finalizarAcaoJogador(msgJogador) {
  atualizarHUD();

  if (jogo.inimigoAtual.vida <= 0) {
    const ehBoss = jogo.inimigoAtual.ehBoss;
    const ehElite = jogo.inimigoAtual.ehElite;
    const ouroGanho = (ehBoss ? 50 : (ehElite ? 20 : 7)) + Math.floor(Math.random() * 11);
    const xpGanho = ehBoss ? 60 : (ehElite ? 40 : 20);

    jogo.heroi.ouro = (jogo.heroi.ouro || 0) + ouroGanho;
    jogo.heroi.xp += xpGanho;
    jogo.combatesVencidosTotal++;
    jogo.inimigoAtual = null;
    atualizarHUD();

    if (ehBoss) {
      const reliquia = ITENS_BOSS[Math.floor(Math.random() * ITENS_BOSS.length)];
      definirFeedback(`Chefe derrotado! Relíquia: ${reliquia.nome} (${reliquia.desc})`);
      renderizarBotoes([
        { titulo: 'EQUIPAR RELÍQUIA', acao: () => { jogo.heroi.adicionarItem(reliquia); jogo.eventosConcluidosNoMapa++; atualizarHUD(); processarProximoEvento(); } },
        { titulo: 'RECUSAR', acao: () => { jogo.eventosConcluidosNoMapa++; processarProximoEvento(); } }
      ]);
      return;
    }

    if (ehElite) {
      const disponiveis = ITENS_COMUNS.filter(i => !jogo.heroi.temItem(i.id));
      if (disponiveis.length === 0) {
        jogo.heroi.ganharNivel();
        definirFeedback(`Elite derrotado! +1 Nível.`);
        jogo.eventosConcluidosNoMapa++;
        atualizarHUD();
        renderizarBotoes([{ titulo: 'CONTINUAR', acao: processarProximoEvento }]);
        return;
      }
      const itemElite = disponiveis[Math.floor(Math.random() * disponiveis.length)];
      definirFeedback(`Elite derrotado! Item: ${itemElite.nome} (${itemElite.desc})`);
      renderizarBotoes([
        { titulo: 'EQUIPAR ITEM', acao: () => { jogo.heroi.adicionarItem(itemElite); jogo.eventosConcluidosNoMapa++; atualizarHUD(); processarProximoEvento(); } },
        { titulo: 'RECUSAR', acao: () => { jogo.eventosConcluidosNoMapa++; processarProximoEvento(); } }
      ]);
      return;
    }

    definirFeedback(`Vitória! +${ouroGanho} Ouro | Escolha um atributo:`);
    renderizarBotoes([
      {
        titulo: '+5% VIDA MÁX',
        acao: () => {
          jogo.heroi.ganharNivel();
          const g = Math.round(jogo.heroi.vidaMax * 0.05);
          jogo.heroi.vidaMax += g;
          jogo.heroi.vida = Math.min(jogo.heroi.vidaMax, jogo.heroi.vida + g);
          jogo.eventosConcluidosNoMapa++;
          atualizarHUD();
          processarProximoEvento();
        }
      },
      {
        titulo: '+1 ATAQUE BASE',
        acao: () => {
          jogo.heroi.ganharNivel();
          jogo.heroi.ataqueBase += 1;
          jogo.eventosConcluidosNoMapa++;
          atualizarHUD();
          processarProximoEvento();
        }
      },
      {
        titulo: '+15 MANA MÁX',
        acao: () => {
          jogo.heroi.ganharNivel();
          jogo.heroi.manaMax += 15;
          jogo.heroi.mana = Math.min(jogo.heroi.manaMax, jogo.heroi.mana + 15);
          jogo.eventosConcluidosNoMapa++;
          atualizarHUD();
          processarProximoEvento();
        }
      }
    ]);
    return;
  }

  const msgInimigo = jogo.inimigoAtual.atacar(jogo.heroi, jogo);
  jogo.heroi.atualizarEfeitos();
  atualizarHUD();
  definirFeedback(`${msgJogador} | ${msgInimigo}`);

  if (jogo.heroi.vida <= 0) {
    encerrarJogo("FIM DE JOGO! Você foi derrotado.");
    return;
  }

  renderizarTurnoCombate();
}

function encerrarJogo(mensagem) {
  jogo.fimDeJogo = true;
  clearInterval(jogo.timerInterval);
  definirFeedback(mensagem);
  renderizarBotoes([
    { titulo: 'JOGAR NOVAMENTE', acao: () => window.location.reload() },
    { titulo: 'VOLTAR AO INÍCIO', acao: () => window.location.href = 'index.html' }
  ]);
}