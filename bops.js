const STORAGE_KEY_BOPS = 'bpmrv_controle_atas_bops_v1';
const BOPS_COLLECTION_NAME = 'taf_bpmrv_controle_bops';

const FIREBASE_CONFIG_BOPS = {
  apiKey: "AIzaSyADdSGtfpY21SNo7xjJlXAu9rSLrjeBW2g",
  authDomain: "taf-bpmrv.firebaseapp.com",
  projectId: "taf-bpmrv",
  storageBucket: "taf-bpmrv.firebasestorage.app",
  messagingSenderId: "720035659679",
  appId: "1:720035659679:web:78848a1d6c29b8c5f6c7aa"
};

const BASES_OPERACIONAIS = [
  { id: 'bop_amambai',        nome: 'BOp Amambai',        unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Amambai - MS' },
  { id: 'bop_angelica',       nome: 'BOp Angélica',       unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Angélica - MS' },
  { id: 'bop_bonito',         nome: 'BOp Bonito',         unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Bonito - MS' },
  { id: 'bop_chap_do_sul',    nome: 'BOp Chap. do Sul',   unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Chapadão do Sul - MS' },
  { id: 'bop_dourados',       nome: 'BOp Dourados',       unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Dourados - MS' },
  { id: 'bop_maracaju',       nome: 'BOp Maracaju',       unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Maracaju - MS' },
  { id: 'bop_nova_andradina', nome: 'BOp Nova Andradina', unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Nova Andradina - MS' },
  { id: 'bop_paranaiba',      nome: 'BOp Paranaíba',      unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Paranaíba - MS' },
  { id: 'bop_ponta_pora',     nome: 'BOp Ponta Porã',     unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Ponta Porã - MS' },
  { id: 'bop_sede',           nome: 'BOp Sede',           unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Campo Grande - MS' },
  { id: 'bop_tres_lagoas',    nome: 'BOp Três Lagoas',    unidade: 'Batalhão de Polícia Militar Rodoviária', regiao: 'Três Lagoas - MS' },
  { id: 'tor',                nome: 'TOR',                unidade: 'Tático Ostensivo Rodoviário — BPMRv',    regiao: 'Campo Grande - MS' }
];

// Estado: { [id]: { marcada: true, dataHora: '08/12/2026 às 12:04' } }
let estadoBops = {};
let filtroAtual = 'ALL';
let toastTimer = null;
let dbFirestore = null;
let firebaseAtivo = false;

function carregarCacheLocal() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY_BOPS);
    estadoBops = salvo ? JSON.parse(salvo) : {};
  } catch (e) {
    console.error('Erro ao ler cache local das BOps:', e);
    estadoBops = {};
  }
}

function salvarCacheLocal() {
  try {
    localStorage.setItem(STORAGE_KEY_BOPS, JSON.stringify(estadoBops));
  } catch (e) {
    console.error('Erro ao salvar cache local das BOps:', e);
  }
}

async function iniciarFirestoreBops() {
  if (typeof firebase === 'undefined') {
    console.warn('SDK do Firebase não carregado.');
    return;
  }

  try {
    const appName = 'taf_app_bpmrv';
    const appExistente = firebase.apps.find(a => a.name === appName);
    const app = appExistente || firebase.initializeApp(FIREBASE_CONFIG_BOPS, appName);

    dbFirestore = typeof app.firestore === 'function' ? app.firestore() : firebase.firestore(app);
    firebaseAtivo = true;

    // Escuta alterações em tempo real na coleção das BOps
    dbFirestore.collection(BOPS_COLLECTION_NAME).onSnapshot((snapshot) => {
      const novoEstado = {};
      snapshot.forEach((doc) => {
        const dados = doc.data();
        if (dados && dados.marcada) {
          novoEstado[doc.id] = {
            marcada: true,
            dataHora: dados.dataHora || ''
          };
        }
      });

      estadoBops = novoEstado;
      salvarCacheLocal();
      atualizarPainel();
    }, (erro) => {
      console.warn('Erro na escuta em tempo real do Firestore:', erro);
    });
  } catch (e) {
    console.warn('Falha ao conectar ao Firestore nas BOps:', e);
    firebaseAtivo = false;
    dbFirestore = null;
  }
}

async function salvarBopNoFirestore(base, marcada, dataHora = '') {
  if (!firebaseAtivo || !dbFirestore) return;
  try {
    const docRef = dbFirestore.collection(BOPS_COLLECTION_NAME).doc(base.id);
    if (marcada) {
      await docRef.set({
        id: base.id,
        nome: base.nome,
        regiao: base.regiao,
        marcada: true,
        dataHora,
        atualizadoEm: new Date().toISOString()
      });
    } else {
      await docRef.delete();
    }
  } catch (e) {
    console.warn(`Erro ao sincronizar ${base.nome} no Firestore:`, e);
    mostrarToast(`${base.nome}: salvo localmente (sem conexão com nuvem).`);
  }
}

async function limparFirestoreBops() {
  if (!firebaseAtivo || !dbFirestore) return;
  try {
    const batch = dbFirestore.batch();
    BASES_OPERACIONAIS.forEach((base) => {
      const docRef = dbFirestore.collection(BOPS_COLLECTION_NAME).doc(base.id);
      batch.delete(docRef);
    });
    await batch.commit();
  } catch (e) {
    console.warn('Erro ao limpar marcações no Firestore:', e);
  }
}

function formatarDataHoraAtual() {
  const agora = new Date();
  const data = agora.toLocaleDateString('pt-BR');
  const hora = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return `${data} às ${hora}`;
}

const timersDesmarcar = {};

function cancelarConfirmacaoDesmarcar(id) {
  if (timersDesmarcar[id]) {
    clearTimeout(timersDesmarcar[id]);
    delete timersDesmarcar[id];
  }
}

function alternarMarcacaoCard(id) {
  const base = BASES_OPERACIONAIS.find(b => b.id === id);
  if (!base) return;

  const jaMarcada = Boolean(estadoBops[id]?.marcada);

  // Se estiver pendente, marca na hora
  if (!jaMarcada) {
    cancelarConfirmacaoDesmarcar(id);
    const dataHora = formatarDataHoraAtual();
    estadoBops[id] = { marcada: true, dataHora };
    salvarCacheLocal();
    atualizarPainel();
    salvarBopNoFirestore(base, true, dataHora);
    mostrarToast(`${base.nome}: Ata marcada como enviada!`);
    return;
  }

  // Se já estiver marcada: 1º clique ativa janela de 3s; 2º clique dentro de 3s desmarca
  if (!timersDesmarcar[id]) {
    timersDesmarcar[id] = setTimeout(() => {
      delete timersDesmarcar[id];
      renderizarCards();
    }, 3000);

    renderizarCards();
    mostrarToast(`Clique novamente em 3s para desmarcar ${base.nome}.`);

    // Dispara a animação da barra de 3s logo após renderizar o card com 100%
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const cardEl = document.querySelector(`[data-bop-id="${id}"] .desmarcar-progresso-bar`);
        if (cardEl) cardEl.style.width = '0%';
      });
    });
    return;
  }

  // Segundo clique dentro dos 3 segundos: confirma desmarcação
  cancelarConfirmacaoDesmarcar(id);
  delete estadoBops[id];
  salvarCacheLocal();
  atualizarPainel();
  salvarBopNoFirestore(base, false);
  mostrarToast(`${base.nome}: marcação removida (Pendente).`);
}

async function limparTodasMarcacoes() {
  const totalMarcadas = Object.keys(estadoBops).length;
  if (totalMarcadas === 0) {
    mostrarToast('Nenhuma Base está marcada no momento.');
    return;
  }

  if (confirm(`Deseja realmente desmarcar todas as ${totalMarcadas} Base(s) Operacional(is)?`)) {
    estadoBops = {};
    salvarCacheLocal();
    atualizarPainel();
    await limparFirestoreBops();
    mostrarToast('Todas as marcações foram limpas.');
  }
}

function filtrarBases(filtro, botaoEl) {
  filtroAtual = filtro;
  document.querySelectorAll('.pill').forEach(btn => btn.classList.remove('active'));
  if (botaoEl) botaoEl.classList.add('active');
  renderizarCards();
}

function atualizarResumo() {
  const total = BASES_OPERACIONAIS.length;
  const enviadas = BASES_OPERACIONAIS.filter(b => Boolean(estadoBops[b.id]?.marcada)).length;
  const pendentes = total - enviadas;
  const percentual = Math.round((enviadas / total) * 100);

  document.getElementById('contador-enviadas').textContent = enviadas;
  document.getElementById('contador-total').textContent = total;
  document.getElementById('pill-enviadas').textContent = enviadas;
  document.getElementById('pill-pendentes').textContent = pendentes;
  document.getElementById('percentual-texto').textContent = `${percentual}%`;
  document.getElementById('barra-progresso').style.width = `${percentual}%`;

  const statusTexto = document.getElementById('status-texto');
  if (enviadas === 0) {
    statusTexto.textContent = 'Nenhuma Ata recebida ainda';
  } else if (enviadas === total) {
    statusTexto.textContent = 'Todas as Bases enviaram a Ata!';
  } else {
    statusTexto.textContent = `${pendentes} Base(s) pendente(s) de envio`;
  }
}

function renderizarCards() {
  const grid = document.getElementById('bops-grid');
  if (!grid) return;

  const listaFiltrada = BASES_OPERACIONAIS.filter(base => {
    const marcada = Boolean(estadoBops[base.id]?.marcada);
    if (filtroAtual === 'ENVIADA') return marcada;
    if (filtroAtual === 'PENDENTE') return !marcada;
    return true;
  });

  if (listaFiltrada.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#64748b; padding: 32px;">Nenhuma Base Operacional encontrada neste filtro.</p>`;
    return;
  }

  grid.innerHTML = listaFiltrada.map((base) => {
    const info = estadoBops[base.id];
    const marcada = Boolean(info?.marcada);
    const confirmando = marcada && Boolean(timersDesmarcar[base.id]);
    const indiceOriginal = BASES_OPERACIONAIS.findIndex(b => b.id === base.id) + 1;
    const codigo = `BPMRv · ${String(indiceOriginal).padStart(2, '0')}`;

    const badgeIcon = marcada
      ? `<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>`
      : `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>`;

    const badgeText = marcada ? 'Enviada' : 'Pendente';
    const rodapePrincipal = marcada ? 'Recebimento confirmado' : 'Clique para confirmar envio';
    const rodapeData = marcada ? `Marcado em ${info.dataHora}` : base.regiao;
    const textoRecebidoMobile = marcada ? `Recebido em ${info.dataHora}` : '';

    return `
      <article
        class="bop-card ${marcada ? 'marcada' : ''} ${confirmando ? 'confirmando-desmarcar' : ''}"
        data-bop-id="${base.id}"
        role="button"
        tabindex="0"
        aria-pressed="${marcada}"
        onclick="alternarMarcacaoCard('${base.id}')"
        onkeydown="if(event.key==='Enter' || event.key===' '){ event.preventDefault(); alternarMarcacaoCard('${base.id}'); }"
      >
        <div class="card-top">
          <span class="status-badge">
            ${badgeIcon}
            <span>${badgeText}</span>
          </span>
          <span class="card-code num">${codigo}</span>
        </div>

        <div class="icon-circle">
          <img src="BOp.ico" alt="Ícone ${base.nome}" />
        </div>

        <div class="card-main">
          <h2 class="bop-title">${base.nome}</h2>
          <p class="bop-subtitle">${base.unidade}</p>
          <p class="card-recebido-em">${textoRecebidoMobile}</p>
          <span class="desmarcar-aviso">Clique novamente em 3s para desmarcar</span>
        </div>

        <div class="card-divider"></div>

        <div class="card-footer-info">
          ${rodapePrincipal}
          <span class="card-footer-date">${rodapeData}</span>
        </div>

        <div class="desmarcar-progresso-wrap" aria-hidden="true">
          <div class="desmarcar-progresso-bar" style="width: 100%;"></div>
        </div>
      </article>
    `;
  }).join('');
}

function atualizarPainel() {
  atualizarResumo();
  renderizarCards();
}

function mostrarToast(mensagem) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = mensagem;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

window.addEventListener('DOMContentLoaded', () => {
  carregarCacheLocal();
  atualizarPainel();
  iniciarFirestoreBops();
});

const STORAGE_KEY_ULTIMA_ATA = 'taf_ultima_ata_ativa_v1';

function obterAtaIdAtual() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const daUrl = (params.get('ata') || params.get('ataId') || params.get('id') || '').trim();
    if (daUrl) {
      localStorage.setItem(STORAGE_KEY_ULTIMA_ATA, daUrl);
      return daUrl;
    }
    return (localStorage.getItem(STORAGE_KEY_ULTIMA_ATA) || '').trim();
  } catch (e) {
    return '';
  }
}

function atualizarLinkVoltarAta() {
  const ataId = obterAtaIdAtual();
  if (!ataId) return;

  const linkVoltar = document.querySelector('a.btn-primary[href*="taf.html"]');
  if (linkVoltar) {
    linkVoltar.href = `taf.html?ata=${encodeURIComponent(ataId)}`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  atualizarLinkVoltarAta();
  carregarCacheLocal();
  atualizarPainel();
  iniciarFirestoreBops();
});
