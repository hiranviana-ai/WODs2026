// =========================================================================
// VARIÁVEIS DE ESTADO DO APLICATIVO
// =========================================================================
let categoriaAtual = "TODOS";
let termoBusca = "";

// Variáveis do Cronômetro
let intervaloTimer = null;
let timerRodando = false;
let modoTimer = "FORTIME"; // FORTIME, AMRAP, EMOM, TABATA
let segundosAtuais = 0;
let segundosConfigurados = 15 * 60; // 15 minutos padrão

// Variável do Wake Lock (Manter tela ativa)
let wakeLockSentinel = null;
let wakeLockAtivo = false;

// =========================================================================
// INICIALIZAÇÃO AO ABRIR O SITE
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderizarListaWods();
  configurarEventosBuscaECategoria();
  verificarSuporteWakeLock();
});

// =========================================================================
// 1. FILTROS, PESQUISA E RENDERIZAÇÃO DA LISTA INICIAL
// =========================================================================
function configurarEventosBuscaECategoria() {
  // Campo de texto de pesquisa
  const campoBusca = document.getElementById("campo-busca");
  campoBusca.addEventListener("input", (e) => {
    termoBusca = e.target.value.toLowerCase().trim();
    renderizarListaWods();
  });

  // Botões de categoria
  const botoesCategoria = document.querySelectorAll(".cat-btn");
  botoesCategoria.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoesCategoria.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaAtual = btn.getAttribute("data-categoria");
      renderizarListaWods();
    });
  });
}

function renderizarListaWods() {
  const grid = document.getElementById("grid-wods");
  const contador = document.getElementById("contador-wods");
  grid.innerHTML = "";

  const filtrados = LISTA_WODS.filter((wod) => {
    // Filtro por categoria
    const bateCategoria =
      categoriaAtual === "TODOS" ||
      wod.categorias.some((cat) => cat.toLowerCase() === categoriaAtual.toLowerCase());

    // Filtro por palavra-chave (nome, exercícios, modalidade, observações)
    const textoCompleto = [
      wod.nome,
      wod.modalidade,
      wod.cargas,
      wod.observacoes,
      ...wod.exercicios,
      ...wod.categorias
    ]
      .join(" ")
      .toLowerCase();

    const bateBusca = termoBusca === "" || textoCompleto.includes(termoBusca);

    return bateCategoria && bateBusca;
  });

  contador.textContent = `${filtrados.length} ${filtrados.length === 1 ? "treino" : "treinos"}`;

  if (filtrados.length === 0) {
    grid.innerHTML = `
      <div class="wod-card" style="grid-column: 1 / -1; text-align: center;">
        <h2>Nenhum treino encontrado 😕</h2>
        <p style="color: var(--texto-cinza);">Tente buscar outro nome ou selecione a categoria "Todos".</p>
      </div>
    `;
    return;
  }

  filtrados.forEach((wod) => {
    const card = document.createElement("div");
    card.className = "wod-card";

    const tagsHtml = wod.categorias
      .map((c) => `<span class="tag">${c}</span>`)
      .join("");

    const resumoExercicios = wod.exercicios.slice(0, 3).join(" • ");

    card.innerHTML = `
      <div>
        <div class="wod-tags">
          ${tagsHtml}
          <span class="tag tag-tempo">⏱ ${wod.tempo}</span>
        </div>
        <h2 style="margin-top: 10px;">${wod.nome}</h2>
        <p style="color: var(--verde-neon); font-weight: 700; font-size: 0.95rem; margin: 4px 0 8px 0;">
          ${wod.modalidade}
        </p>
        <p class="wod-resumo">${resumoExercicios}</p>
      </div>
      <button class="btn-abrir" onclick="abrirWod('${wod.id}')">ABRIR TREINO</button>
    `;

    grid.appendChild(card);
  });
}

// =========================================================================
// 2. NAVEGAÇÃO ENTRE LISTA E PÁGINA DO WOD
// =========================================================================
function abrirWod(id) {
  const wod = LISTA_WODS.find((item) => item.id === id);
  if (!wod) return;

  // Alterna telas
  document.getElementById("tela-lista").classList.add("hidden");
  document.getElementById("tela-detalhe").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Configura o cronômetro automaticamente conforme o WOD
  document.getElementById("input-minutos").value = wod.tempoMinutos || 15;
  selecionarModoTimer(wod.modoTimerPadrao || "FORTIME");

  // Monta os detalhes da ficha
  const tagsHtml = wod.categorias
    .map((c) => `<span class="tag">${c}</span>`)
    .join("");

  const listaExerciciosHtml = wod.exercicios
    .map((ex) => `<li>${ex}</li>`)
    .join("");

  const imagemHtml = wod.imagem
    ? `
      <div class="ficha-bloco">
        <h3>📸 Imagem Original do Treino</h3>
        <div class="wod-imagem-container">
          <img src="${wod.imagem}" alt="Imagem do treino ${wod.nome}" loading="lazy" />
        </div>
      </div>
    `
    : "";

  const ficha = document.getElementById("ficha-conteudo");
  ficha.innerHTML = `
    <div class="wod-tags">${tagsHtml}</div>
    <h2 class="ficha-titulo">${wod.nome}</h2>

    <div class="ficha-info-grid">
      <div class="info-item">
        <span>Modalidade</span>
        <strong>${wod.modalidade}</strong>
      </div>
      <div class="info-item">
        <span>Tempo Previsto / Cap</span>
        <strong>${wod.tempo}</strong>
      </div>
    </div>

    <div class="ficha-bloco">
      <h3>🏋️ Lista de Exercícios & Repetições</h3>
      <ul class="lista-exercicios">
        ${listaExerciciosHtml}
      </ul>
    </div>

    <div class="ficha-bloco">
      <h3>⚖️ Cargas (Masculino / Feminino)</h3>
      <div class="box-cargas">${wod.cargas || "Peso corporal / Conforme orientação do coach"}</div>
    </div>

    <div class="ficha-bloco">
      <h3>📝 Observações & Adaptações</h3>
      <div class="box-obs">${wod.observacoes || "Mantenha a boa técnica durante todo o treino."}</div>
    </div>

    ${imagemHtml}
  `;
}

function voltarParaLista() {
  pausarTimer();
  document.getElementById("tela-detalhe").classList.add("hidden");
  document.getElementById("tela-lista").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================================
// 3. CRONÔMETROS FUNCIONAIS (FOR TIME, AMRAP, EMOM, REGRESSIVO)
// =========================================================================
function selecionarModoTimer(novoModo) {
  pausarTimer();
  modoTimer = novoModo;

  // Atualiza botão ativo
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-mode") === novoModo);
  });

  atualizarTempoConfigurado();
}

function atualizarTempoConfigurado() {
  pausarTimer();
  const minutos = parseInt(document.getElementById("input-minutos").value, 10) || 1;
  segundosConfigurados = minutos * 60;

  const indicadorRound = document.getElementById("indicador-round");

  if (modoTimer === "FORTIME") {
    segundosAtuais = 0;
    indicadorRound.textContent = `Cap: ${minutos} min`;
  } else if (modoTimer === "AMRAP" || modoTimer === "TABATA") {
    segundosAtuais = segundosConfigurados;
    indicadorRound.textContent = `Alvo: ${minutos} min`;
  } else if (modoTimer === "EMOM") {
    segundosAtuais = 0;
    indicadorRound.textContent = `Round: 1 / ${minutos}`;
  }

  atualizarVisor();
  document.getElementById("status-timer").textContent = "PRONTO PARA INICIAR";
}

function iniciarTimer() {
  if (timerRodando) return;
  timerRodando = true;
  document.getElementById("status-timer").textContent = "🔥 TREINO EM ANDAMENTO";

  intervaloTimer = setInterval(() => {
    if (modoTimer === "FORTIME") {
      segundosAtuais++;
      if (segundosAtuais >= segundosConfigurados) {
        finalizarTempo("TEMPO LIMITE (TIME CAP) ATINGIDO!");
      }
    } else if (modoTimer === "AMRAP" || modoTimer === "TABATA") {
      if (segundosAtuais > 0) {
        segundosAtuais--;
      } else {
        finalizarTempo("TEMPO ESGOTADO! BOM TREINO!");
      }
    } else if (modoTimer === "EMOM") {
      segundosAtuais++;
      const minutosTotais = Math.floor(segundosConfigurados / 60);
      const roundAtual = Math.floor(segundosAtuais / 60) + 1;

      if (segundosAtuais >= segundosConfigurados) {
        finalizarTempo("EMOM CONCLUÍDO!");
      } else {
        document.getElementById("indicador-round").textContent = `Round: ${roundAtual} / ${minutosTotais}`;
      }
    }

    atualizarVisor();
  }, 1000);
}

function pausarTimer() {
  timerRodando = false;
  clearInterval(intervaloTimer);
  if (segundosAtuais > 0) {
    document.getElementById("status-timer").textContent = "⏸ TREINO PAUSADO";
  }
}

function reiniciarTimer() {
  pausarTimer();
  atualizarTempoConfigurado();
}

function finalizarTempo(mensagem) {
  pausarTimer();
  document.getElementById("status-timer").textContent = `🏁 ${mensagem}`;
}

function atualizarVisor() {
  const visor = document.getElementById("visor-tempo");

  if (modoTimer === "EMOM") {
    // No EMOM mostra os segundos dentro do minuto atual (00 a 59)
    const segNoMinuto = segundosAtuais % 60;
    const minCorridos = Math.floor(segundosAtuais / 60);
    visor.textContent = `${formatarDoisDigitos(minCorridos)}:${formatarDoisDigitos(segNoMinuto)}`;
  } else {
    const mins = Math.floor(segundosAtuais / 60);
    const segs = segundosAtuais % 60;
    visor.textContent = `${formatarDoisDigitos(mins)}:${formatarDoisDigitos(segs)}`;
  }
}

function formatarDoisDigitos(numero) {
  return numero < 10 ? "0" + numero : numero;
}

// =========================================================================
// 4. WAKE LOCK API (IMPEDIR QUE A TELA DO CELULAR APAGUE)
// =========================================================================
function verificarSuporteWakeLock() {
  const aviso = document.getElementById("aviso-wakelock");
  if (!("wakeLock" in navigator)) {
    aviso.textContent = "⚠️ Seu navegador não suporta bloqueio automático de tela. Aumente o tempo de tela nas configurações do celular.";
  }
}

async function alternarWakeLock() {
  const btn = document.getElementById("btn-wakelock");
  const aviso = document.getElementById("aviso-wakelock");

  if (!("wakeLock" in navigator)) {
    aviso.textContent = "⚠️ Recurso não suportado neste navegador/aparelho.";
    return;
  }

  if (!wakeLockAtivo) {
    try {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockAtivo = true;
      btn.classList.add("ativo");
      btn.textContent = "🔆 MANTER TELA ATIVA: ATIVADO";
      aviso.textContent = "A tela permanecerá ligada enquanto esta aba estiver aberta.";

      wakeLockSentinel.addEventListener("release", () => {
        wakeLockAtivo = false;
        btn.classList.remove("ativo");
        btn.textContent = "🔆 MANTER TELA ATIVA: DESATIVADO";
      });
    } catch (err) {
      aviso.textContent = "Não foi possível ativar (verifique se a economia de bateria está ligada).";
    }
  } else {
    if (wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
    wakeLockAtivo = false;
    btn.classList.remove("ativo");
    btn.textContent = "🔆 MANTER TELA ATIVA: DESATIVADO";
    aviso.textContent = "";
  }
}

// Reativa o Wake Lock se você minimizar o navegador e voltar para o treino
document.addEventListener("visibilitychange", async () => {
  if (wakeLockAtivo && document.visibilityState === "visible" && "wakeLock" in navigator) {
    try {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
    } catch (e) {}
  }
});
