/**
 * ============================================================================
 * DADOS OFICIAIS DOS PROTOCOLOS TAF (FEMININO E MASCULINO)
 * ============================================================================
 */
const AGE_GROUPS = [
  'Até 25',
  '26 a 30',
  '31 a 35',
  '36 a 40',
  '41 a 45',
  '46 a 50',
  'Acima de 51'
];

const MALE_OPTIONAL_ARM_AGES = ['36 a 40', '41 a 45', '46 a 50', 'Acima de 51'];

const PROTOCOLO_FEMININO = [
  [700, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [750, 0, 3, 0, 0, 0, 0, 0, 0, 1.5],
  [800, 0, 4, 0, 0, 0, 0, 0, 1, 2],
  [850, 0, 5, 0, 0, 0, 0, 0, 1.5, 2.5],
  [900, 0, 6, 0, 0, 0, 0, 0, 2, 3],
  [950, 0, 7, 0, 0, 0, 0, 0, 2.5, 3.5],
  [1000, 0, 8, 0, 0, 0, 0, 1, 3, 4],
  [1050, 1, 9, 0, 0, 0, 0, 1.5, 3.5, 4.5],
  [1100, 2, 10, 0, 0, 0, 1, 2, 4, 5],
  [1150, 3, 11, 0, 0, 0, 1.5, 2.5, 4.5, 5.5],
  [1200, 4, 12, 0, 0, 1, 2, 3, 5, 6],
  [1250, 5, 13, 0, 1, 1.5, 2.5, 3.5, 5.5, 6.5],
  [1300, 6, 14, 1, 1.5, 2, 3, 4, 6, 7],
  [1350, 7, 15, 1.5, 2, 2.5, 3.5, 4.5, 6.5, 7.5],
  [1400, 8, 16, 2, 2.5, 3, 4, 5, 7, 8],
  [1450, 9, 17, 2.5, 3, 3.5, 4.5, 5.5, 7.5, 8.5],
  [1500, 10, 18, 3, 3.5, 4, 5, 6, 8, 9],
  [1550, 11, 19, 3.5, 4, 4.5, 5.5, 6.5, 8.5, 9.5],
  [1600, 12, 20, 4, 4.5, 5, 6, 7, 9, 10],
  [1650, 13, 21, 4.5, 5, 5.5, 6.5, 7.5, 9.5, 10],
  [1700, 14, 22, 5, 5.5, 6, 7, 8, 10, 10],
  [1750, 15, 23, 5.5, 6, 6.5, 7.5, 8.5, 10, 10],
  [1800, 16, 24, 6, 6.5, 7, 8, 9, 10, 10],
  [1850, 17, 25, 6.5, 7, 7.5, 8.5, 9.5, 10, 10],
  [1900, 18, 26, 7, 7.5, 8, 9, 10, 10, 10],
  [1950, 19, 28, 7.5, 8, 8.5, 9.5, 10, 10, 10],
  [2000, 20, 30, 8, 8.5, 9, 10, 10, 10, 10],
  [2050, 21, 34, 8.5, 9, 9.5, 10, 10, 10, 10],
  [2100, 22, 36, 9, 9.5, 10, 10, 10, 10, 10],
  [2150, 23, 37, 9.5, 10, 10, 10, 10, 10, 10],
  [2200, 24, 38, 10, 10, 10, 10, 10, 10, 10]
];

const PROTOCOLO_MASCULINO = [
  [1000, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1100, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1.5],
  [1200, 0, 0, 3, 0, 0, 0, 0, 0, 1, 2],
  [1250, 0, 0, 4, 0, 0, 0, 0, 0, 1.5, 2.5],
  [1300, 0, 0, 5, 0, 0, 0, 0, 0, 2, 3],
  [1350, 0, 0, 6, 0, 0, 0, 0, 0, 2.5, 3.5],
  [1400, 0, 0, 7, 0, 0, 0, 0, 1, 3, 4],
  [1450, 0, 0, 8, 0, 0, 0, 0, 1.5, 3.5, 4.5],
  [1500, 1, 0, 9, 0, 0, 0, 1, 2, 4, 5],
  [1550, 2, 0, 10, 0, 0, 0, 1.5, 2.5, 4.5, 5.5],
  [1600, 3, 0, 11, 0, 0, 0, 2, 3, 5, 6],
  [1650, 4, 0, 12, 0, 0, 0, 2.5, 3.5, 5.5, 6.5],
  [1700, 5, 0, 13, 0, 0, 1, 3, 4, 6, 7],
  [1750, 6, 0, 14, 0, 0, 1.5, 3.5, 4.5, 6.5, 7.5],
  [1800, 7, 0, 15, 0, 1, 2, 4, 5, 7, 8],
  [1850, 8, 0, 16, 0, 1.5, 2.5, 4.5, 5.5, 7.5, 8.5],
  [1900, 9, 0, 17, 1, 2, 3, 5, 6, 8, 9],
  [1950, 10, 0, 18, 1.5, 2.5, 3.5, 5.5, 6.5, 8.5, 9.5],
  [2000, 11, 1, 19, 2, 3, 4, 6, 7, 9, 10],
  [2050, 12, 1, 20, 2.5, 3.5, 4.5, 6.5, 7.5, 9.5, 10],
  [2100, 13, 1, 22, 3, 4, 5, 7, 8, 10, 10],
  [2150, 14, 1, 24, 3.5, 4.5, 5.5, 7.5, 8.5, 10, 10],
  [2200, 15, 1, 26, 4, 5, 6, 8, 9, 10, 10],
  [2250, 16, 1, 28, 4.5, 5.5, 6.5, 8.5, 9.5, 10, 10],
  [2300, 17, 2, 31, 5, 6, 7, 9, 10, 10, 10],
  [2350, 18, 3, 33, 5.5, 6.5, 7.5, 9.5, 10, 10, 10],
  [2400, 19, 4, 35, 6, 7, 8, 10, 10, 10, 10],
  [2450, 20, 5, 37, 6.5, 7.5, 8.5, 10, 10, 10, 10],
  [2500, 21, 6, 39, 7, 8, 9, 10, 10, 10, 10],
  [2550, 22, 7, 41, 7.5, 8.5, 9.5, 10, 10, 10, 10],
  [2600, 23, 8, 43, 8, 9, 10, 10, 10, 10, 10],
  [2650, 24, 9, 45, 8.5, 9.5, 10, 10, 10, 10, 10],
  [2700, 26, 10, 47, 9, 10, 10, 10, 10, 10, 10],
  [2750, 27, 11, 48, 9.5, 10, 10, 10, 10, 10, 10],
  [2800, 28, 12, 49, 10, 10, 10, 10, 10, 10, 10]
];

const STORAGE_KEY = 'taf_ata_registros_v2';
const ATA_META_KEY = 'taf_ata_cabecalho_v2';
const ATAS_COLLECTION_NAME = 'taf_bpmrv_atas';
const UNIDADE_PADRAO_ATA = 'Batalhão de Polícia Militar Rodoviária';

let currentAtaId = '';
let currentAtaDoc = null;
let isAtaEncerrada = false;

let records = [];
let currentRefProtocol = 'Masculino';
let pendingClearAll = false;
let currentFaixaEtaria = 'Até 25';

const STORAGE_KEY_ULTIMA_ATA = 'taf_ultima_ata_ativa_v1';

function getAtaIdFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const raw = String(params.get('ata') || params.get('ataId') || params.get('id') || '').trim();
    if (raw) {
      localStorage.setItem(STORAGE_KEY_ULTIMA_ATA, raw);
      return raw;
    }
    return String(localStorage.getItem(STORAGE_KEY_ULTIMA_ATA) || '').trim();
  } catch (e) {
    return '';
  }
}

function getScopedStorageKey(baseKey) {
  return currentAtaId ? `${baseKey}__ata_${currentAtaId}` : baseKey;
}

function updateAtaLockState(status) {
  const normalized = normalizeAtaStatus(status, currentAtaDoc);
  isAtaEncerrada = normalized === 'ENCERRADA';
  document.body.classList.toggle('is-ata-locked', isAtaEncerrada);

  let banner = document.getElementById('ata-status-context-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'ata-status-context-banner';
    banner.className = 'ata-locked-banner noprint';
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.insertAdjacentElement('afterbegin', banner);
    }
  }

  const ataLabel = currentAtaDoc?.titulo || currentAtaDoc?.nome || currentAtaDoc?.numero || currentAtaDoc?.periodo ||
    (currentAtaId ? `Ata ${currentAtaId}` : 'Ata Atual');

  if (isAtaEncerrada) {
    banner.className = 'ata-locked-banner locked noprint';
    banner.innerHTML = `
      <div>
        <b>ATA ENCERRADA — SOMENTE LEITURA</b>
        <small>${escapeHtml(ataLabel)}${currentAtaId ? ` · ID: ${escapeHtml(currentAtaId)}` : ''} — Novos lançamentos, edições e exclusões estão bloqueados.</small>
      </div>
      <span class="st no">ENCERRADA</span>`;
  } else if (currentAtaId) {
    banner.className = 'ata-locked-banner open noprint';
    banner.innerHTML = `
      <div>
        <b>ATA ABERTA — ${escapeHtml(ataLabel)}</b>
        <small>ID: ${escapeHtml(currentAtaId)} · Lançamentos vinculados a esta Ata.</small>
      </div>
      <span class="st ok">ABERTA</span>`;
  } else {
    banner.className = 'ata-locked-banner neutral noprint';
    banner.innerHTML = `
      <div>
        <b>MODO ATA PADRÃO</b>
        <small>Nenhuma Ata específica informada na URL (?ata=...). Usando armazenamento padrão.</small>
      </div>
      <span class="chip">PADRÃO</span>`;
  }

  applyLockToControls();
}

function applyLockToControls() {
  const locked = Boolean(isAtaEncerrada);

  const formControls = document.querySelectorAll(
    '#taf-form input, #taf-form select, #taf-form textarea, #taf-form button:not([type="button"].noprint-allow)'
  );
  formControls.forEach(el => {
    if (el.id === 'btn-calcular-voltas' || el.closest('#corrida-calc-modal')) return;
    el.disabled = locked;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.readOnly = locked;
    }
  });

  const dockSubmit = document.getElementById('btn-submit');
  if (dockSubmit) dockSubmit.disabled = locked;

  const clearBtn = document.getElementById('btn-limpar-ata');
  if (clearBtn) clearBtn.disabled = locked;

  const importInput = document.getElementById('import-json-input');
  if (importInput) importInput.disabled = locked;

  ['ata-om', 'ata-data', 'ata-comissao'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.disabled = locked;
      el.readOnly = locked;
    }
  });

  document.querySelectorAll('input[name="ata-semestre"]').forEach(r => {
    r.disabled = locked;
  });

  const editBadge = document.getElementById('editing-badge');
  if (editBadge && locked) {
    editBadge.classList.add('hidden');
  }
}

function guardAtaWrite(actionLabel = 'alterar esta Ata') {
  if (!isAtaEncerrada) return true;
  showToast(`Esta Ata está ENCERRADA (somente leitura). Não é possível ${actionLabel}.`, 'error');
  return false;
}

function formatPt(num, decimals = 1) {
  const val = Number.isFinite(num) ? num : 0;
  return val.toFixed(decimals).replace('.', ',');
}

function getAgeGroupFromAge(idade) {
  if (!Number.isFinite(idade) || idade <= 0) return 'Até 25';
  if (idade <= 25) return 'Até 25';
  if (idade <= 30) return '26 a 30';
  if (idade <= 35) return '31 a 35';
  if (idade <= 40) return '36 a 40';
  if (idade <= 45) return '41 a 45';
  if (idade <= 50) return '46 a 50';
  return 'Acima de 51';
}

function onIdadeInput() {
  const raw = document.getElementById('militar-idade').value.trim();
  const idade = raw === '' ? null : Number(raw);
  currentFaixaEtaria = getAgeGroupFromAge(idade);
  const badge = document.getElementById('faixa-auto-badge');
  if (badge) {
    badge.textContent = idade !== null && Number.isFinite(idade) && idade > 0
      ? `Faixa: ${currentFaixaEtaria}`
      : 'Faixa: autom.';
  }
  onProtocolOrAgeChange();
}

function showToast(message, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = message;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 250); }, 3200);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function canMaleChooseApoio(sexo, faixaEtaria) {
  return sexo === 'Masculino' && MALE_OPTIONAL_ARM_AGES.includes(faixaEtaria);
}

function resolveModalidadeBraco(sexo, faixaEtaria, desejada) {
  if (sexo === 'Feminino') return 'apoio';
  if (!canMaleChooseApoio(sexo, faixaEtaria)) return 'barra';
  return desejada === 'apoio' ? 'apoio' : 'barra';
}

function calcularPontuacaoProva(sexo, prova, valorObtido, faixaEtaria) {
  if (valorObtido === null || valorObtido === undefined || Number.isNaN(valorObtido) || valorObtido < 0) {
    return { pontos: 0, patamarAtingido: null };
  }
  if (prova === 'barra' && sexo !== 'Masculino') {
    return { pontos: 0, patamarAtingido: null };
  }

  const ageIdx = AGE_GROUPS.indexOf(faixaEtaria);
  if (ageIdx === -1) return { pontos: 0, patamarAtingido: null };

  const isMasc = sexo === 'Masculino';
  const rows = isMasc ? PROTOCOLO_MASCULINO : PROTOCOLO_FEMININO;

  let colIdx = -1;
  if (prova === 'corrida') colIdx = 0;
  else if (prova === 'apoio') colIdx = 1;
  else if (prova === 'barra') colIdx = 2;
  else if (prova === 'abdominal') colIdx = isMasc ? 3 : 2;

  const scoreStartIdx = isMasc ? 4 : 3;
  const scoreIdx = scoreStartIdx + ageIdx;

  let patamarAtingido = null;
  let pontos = 0;

  for (let i = 0; i < rows.length; i++) {
    const threshold = rows[i][colIdx];
    if (valorObtido >= threshold) {
      const scoreRow = rows[i][scoreIdx];
      if (scoreRow >= pontos) {
        pontos = scoreRow;
        patamarAtingido = threshold;
      }
    } else {
      break;
    }
  }

  return { pontos, patamarAtingido };
}

function calcularAvaliacaoTAF({ sexo, faixaEtaria, modalidadeBraco, corrida, bracoValor, abdominal }) {
  const modEfetiva = resolveModalidadeBraco(sexo, faixaEtaria, modalidadeBraco);

  const pBraco = calcularPontuacaoProva(sexo, modEfetiva, bracoValor, faixaEtaria);
  const pAbdominal = calcularPontuacaoProva(sexo, 'abdominal', abdominal, faixaEtaria);
  const pCorrida = calcularPontuacaoProva(sexo, 'corrida', corrida, faixaEtaria);

  const somaNotas = pBraco.pontos + pAbdominal.pontos + pCorrida.pontos;
  const mediaBruta = somaNotas / 3;
  const mediaArredondada = Math.round((mediaBruta + Number.EPSILON) * 100) / 100;
  const isApto = mediaArredondada >= 7.0;

  const statusLabel = sexo === 'Feminino'
    ? (isApto ? 'APTA' : 'INAPTA')
    : (isApto ? 'APTO' : 'INAPTO');

  return {
    modalidadeBraco: modEfetiva,
    somaNotas,
    mediaFinal: mediaArredondada,
    isApto,
    statusLabel,
    detalhes: {
      braco: { modalidade: modEfetiva, valor: bracoValor, ...pBraco },
      abdominal: { valor: abdominal, ...pAbdominal },
      corrida: { valor: corrida, ...pCorrida }
    }
  };
}

function getProtocolLimits(sexo) {
  const isMasc = sexo === 'Masculino';
  const rows = isMasc ? PROTOCOLO_MASCULINO : PROTOCOLO_FEMININO;
  const abdIdx = isMasc ? 3 : 2;

  const corridas = rows.map(r => r[0]);
  const apoios = rows.map(r => r[1]);
  const barras = isMasc ? rows.map(r => r[2]) : [];
  const abdominais = rows.map(r => r[abdIdx]);

  return {
    corrida: { min: Math.min(...corridas), max: Math.max(...corridas) },
    apoio: { min: Math.min(...apoios), max: Math.max(...apoios) },
    barra: isMasc ? { min: Math.min(...barras), max: Math.max(...barras) } : null,
    abdominal: { min: Math.min(...abdominais), max: Math.max(...abdominais) }
  };
}

function getSituacaoTafSelecionada() {
  const el = document.querySelector('input[name="situacao-taf"]:checked');
  return el ? el.value : 'AVALIADO';
}

function setSituacaoTafSelecionada(val) {
  const target = ['NAO_AVALIADO', 'AUSENTE'].includes(val) ? val : 'AVALIADO';
  const radio = document.querySelector(`input[name="situacao-taf"][value="${target}"]`);
  if (radio) radio.checked = true;
}

function formatParecerNaoAvaliado(parecerTipo, parecerDetalhe) {
  const tipoUpper = String(parecerTipo || 'DISP. ESFORÇO FÍSICO').trim().toUpperCase();
  if (tipoUpper === 'OUTROS') {
    const clean = String(parecerDetalhe || '').trim().toUpperCase();
    return clean || 'OUTROS';
  }
  return tipoUpper || 'DISP. ESFORÇO FÍSICO';
}

function onParecerNaoAvaliadoChange() {
  const parecer = (document.getElementById('parecer-nao-avaliado')?.value || '').toUpperCase();
  const wrap = document.getElementById('outros-especificar-wrap');
  if (wrap) {
    wrap.classList.toggle('hidden', parecer !== 'OUTROS');
  }
  if (parecer !== 'OUTROS') {
    const det = document.getElementById('parecer-outros-detalhe');
    if (det) det.value = '';
  }
  recalculateLive();
}

function onSituacaoTafChange() {
  const situacao = getSituacaoTafSelecionada();
  const isAvaliado = situacao === 'AVALIADO';
  const isNaoAvaliado = situacao === 'NAO_AVALIADO';
  const isAusente = situacao === 'AUSENTE';

  document.getElementById('nao-avaliado-box')?.classList.toggle('hidden', !isNaoAvaliado);
  document.getElementById('ausente-box')?.classList.toggle('hidden', !isAusente);
  document.getElementById('dados-fisicos-box')?.classList.toggle('hidden', !isAvaliado);

  if (isNaoAvaliado) {
    onParecerNaoAvaliadoChange();
  } else {
    recalculateLive();
  }
}

function readFormValues() {
  const situacaoTaf = getSituacaoTafSelecionada();
  const parecerTipo = document.getElementById('parecer-nao-avaliado')?.value || 'Disp. Esforço Físico';
  const rawDetalhe = document.getElementById('parecer-outros-detalhe')?.value.trim() || '';
  const parecerDetalhe = rawDetalhe.toUpperCase() === 'OUTROS' ? '' : rawDetalhe;
  const parecerTexto = situacaoTaf === 'AUSENTE'
    ? 'AUSENTE'
    : situacaoTaf === 'NAO_AVALIADO'
      ? formatParecerNaoAvaliado(parecerTipo, parecerDetalhe)
      : '';

  const sexoEl = document.querySelector('input[name="sexo"]:checked');
  const sexo = sexoEl ? sexoEl.value : 'Masculino';

  const parseNumOrNull = (id) => {
    const raw = document.getElementById(id).value.trim();
    if (raw === '') return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  };

  const idade = parseNumOrNull('militar-idade');
  currentFaixaEtaria = getAgeGroupFromAge(idade);

  const modRadio = document.querySelector('input[name="modalidade-braco"]:checked');
  const modDesejada = modRadio ? modRadio.value : 'barra';
  const modalidadeBraco = resolveModalidadeBraco(sexo, currentFaixaEtaria, modDesejada);

  const isOutros = situacaoTaf === 'NAO_AVALIADO' && String(parecerTipo).toUpperCase() === 'OUTROS';

  return {
    id: document.getElementById('edit-id').value.trim(),
    posto: document.getElementById('militar-posto').value.trim(),
    nome: document.getElementById('militar-nome').value.trim(),
    re: document.getElementById('militar-re').value.trim(),
    situacaoTaf,
    parecerTipo: situacaoTaf === 'NAO_AVALIADO' ? parecerTipo : '',
    parecerDetalhe: isOutros ? parecerDetalhe : '',
    parecerTexto,
    idade,
    sexo,
    faixaEtaria: currentFaixaEtaria,
    modalidadeBraco,
    bracoValor: situacaoTaf === 'AVALIADO' ? parseNumOrNull('prova-braco') : null,
    abdominal: situacaoTaf === 'AVALIADO' ? parseNumOrNull('prova-abdominal') : null,
    corrida: situacaoTaf === 'AVALIADO' ? parseNumOrNull('prova-corrida') : null,
    obs: document.getElementById('militar-obs').value.trim()
  };
}

function onProtocolOrAgeChange() {
  const sexoEl = document.querySelector('input[name="sexo"]:checked');
  const sexo = sexoEl ? sexoEl.value : 'Masculino';
  const rawIdade = document.getElementById('militar-idade').value.trim();
  const idade = rawIdade === '' ? null : Number(rawIdade);
  currentFaixaEtaria = getAgeGroupFromAge(idade);

  const isMasc = sexo === 'Masculino';
  const armBox = document.getElementById('arm-modality-box');
  const radioBarra = document.querySelector('input[name="modalidade-braco"][value="barra"]');
  const radioApoio = document.getElementById('radio-mod-apoio');
  const ruleNote = document.getElementById('arm-modality-rule-note');

  if (!isMasc) {
    armBox.classList.add('hidden');
    radioApoio.disabled = false;
    radioApoio.checked = true;
  } else {
    armBox.classList.remove('hidden');
    const permiteApoio = canMaleChooseApoio(sexo, currentFaixaEtaria);
    if (permiteApoio) {
      radioApoio.disabled = isAtaEncerrada;
      ruleNote.innerHTML = 'Faixa <strong>36 anos ou mais</strong>: escolha entre <strong>Barra Fixa</strong> ou <strong>Apoio</strong> como 1ª prova.';
    } else {
      radioBarra.checked = true;
      radioApoio.disabled = true;
      ruleNote.innerHTML = 'Abaixo de 36 anos: <strong>Barra Fixa obrigatória</strong> (opção por Apoio somente a partir de 36 anos).';
    }
  }

  onArmModalityChange();
}

function onArmModalityChange() {
  const sexoEl = document.querySelector('input[name="sexo"]:checked');
  const sexo = sexoEl ? sexoEl.value : 'Masculino';
  const modRadio = document.querySelector('input[name="modalidade-braco"]:checked');
  const modalidade = resolveModalidadeBraco(sexo, currentFaixaEtaria, modRadio ? modRadio.value : 'barra');

  const limits = getProtocolLimits(sexo);
  document.getElementById('ref-abdominal').textContent = `Tabela: ${limits.abdominal.min} a ${limits.abdominal.max} rep.`;
  document.getElementById('ref-corrida').textContent = `Tabela: ${limits.corrida.min}m a ${limits.corrida.max}m`;

  const lblBraco = document.getElementById('lbl-prova-braco');
  const refBraco = document.getElementById('ref-braco');

  if (modalidade === 'barra') {
    lblBraco.textContent = '1. Barra Fixa';
    refBraco.textContent = `Tabela: ${limits.barra.min} a ${limits.barra.max} rep.`;
  } else {
    lblBraco.textContent = '1. Apoio';
    refBraco.textContent = `Tabela: ${limits.apoio.min} a ${limits.apoio.max} rep.`;
  }

  recalculateLive();
}

function recalculateLive() {
  const data = readFormValues();
  const meterBox = document.getElementById('live-meter-box');
  const heroLabel = document.getElementById('live-hero-label');

  if (data.situacaoTaf !== 'AVALIADO') {
    const isAusente = data.situacaoTaf === 'AUSENTE';
    const titulo = isAusente ? 'AUSENTE' : 'NÃO AVALIADO';
    const parecer = isAusente ? 'AUSENTE' : data.parecerTexto;

    document.getElementById('live-protocol-pill').textContent =
      isAusente ? 'Seção 3 · Ausentes' : 'Seção 2 · Não avaliados';
    heroLabel.textContent = 'Situação na Ata';
    document.getElementById('live-media-hero').textContent = '—';
    document.getElementById('live-status-text').textContent = titulo;
    document.getElementById('live-status-banner').className = 'score alt';

    document.getElementById('dock-media').textContent = '—';
    const ds = document.getElementById('dock-status');
    ds.textContent = titulo;
    ds.className = '';

    if (meterBox) meterBox.classList.add('hidden');
    document.getElementById('live-breakdown-list').innerHTML = `
      <div class="bk">
        <div>
          <b>Parecer registrado</b>
          <small>${isAusente ? 'Não compareceu ao TAF' : 'Dispensa / afastamento comprovado'}</small>
        </div>
        <span class="num" style="font-size:14px">${escapeHtml(parecer)}</span>
      </div>`;
    return;
  }

  if (meterBox) meterBox.classList.remove('hidden');
  heroLabel.textContent = 'Média final';

  const calc = calcularAvaliacaoTAF(data);
  const d = calc.detalhes;
  const idle = data.bracoValor === null && data.abdominal === null && data.corrida === null;
  const setBadge = (id, pts) => {
    const el = document.getElementById(id);
    el.textContent = formatPt(pts, 1);
    el.className = 'pts' + (pts >= 7 ? ' ok' : pts > 0 ? ' mid' : '');
  };
  setBadge('pts-braco-badge', d.braco.pontos);
  setBadge('pts-abdominal-badge', d.abdominal.pontos);
  setBadge('pts-corrida-badge', d.corrida.pontos);

  const modTag = data.sexo === 'Masculino' && calc.modalidadeBraco === 'barra' ? 'barra fixa' : 'apoio';
  document.getElementById('live-protocol-pill').textContent =
    `${data.sexo}, ${data.idade !== null ? data.idade + ' anos, ' : ''}faixa ${data.faixaEtaria}, ${modTag}`;

  const state = idle ? 'idle' : calc.isApto ? 'ok' : 'no';
  const label = idle ? 'Aguardando' : calc.statusLabel;
  const media = formatPt(calc.mediaFinal, 2);
  document.getElementById('live-status-banner').className = 'score ' + state;
  document.getElementById('live-media-hero').textContent = media;
  document.getElementById('live-status-text').textContent = label;
  document.getElementById('dock-media').textContent = media;
  const ds = document.getElementById('dock-status');
  ds.textContent = label; ds.className = state;
  document.getElementById('live-soma-pts').textContent = formatPt(calc.somaNotas, 1);
  document.getElementById('live-progress-bar').style.width = `${Math.min(100, calc.mediaFinal * 10)}%`;
  const diff = calc.somaNotas - 21;
  document.getElementById('live-diff-meta').textContent = idle ? '' :
    calc.isApto ? `${formatPt(diff, 1)} pts acima do mínimo` : `faltam ${formatPt(Math.max(0, -diff), 1)} pts`;

  const items = [
    [calc.modalidadeBraco === 'barra' ? '1. Barra fixa' : '1. Apoio', 'rep.', d.braco],
    ['2. Abdominal', 'rep.', d.abdominal],
    ['3. Corrida', 'm', d.corrida]
  ];
  document.getElementById('live-breakdown-list').innerHTML = items.map(([l, u, i]) => {
    const info = i.valor === null ? 'não informado'
      : `${i.valor} ${u}, ${i.patamarAtingido !== null ? `patamar ${i.patamarAtingido} ${u}` : 'abaixo do mínimo'}`;
    return `<div class="bk"><div><b>${l}</b><small>${info}</small></div><span class="num ${i.pontos >= 7 ? 'g' : ''}">${formatPt(i.pontos, 1)}</span></div>`;
  }).join('');
}

function cleanNameForDup(str) {
  return normalizeText(str || '')
    .replace(/\b(cel|tc|maj|cap|1ten|2ten|asp|st|1sgt|2sgt|3sgt|sgt|cb|sd|al|pm)\b/g, ' ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isInitialToken(token) {
  return /^[a-z]$/.test(token);
}

function namesMatchStrict(nameA, nameB) {
  if (!nameA || !nameB) return false;
  if (nameA === nameB) return true;

  const tokensA = nameA.split(' ').filter(Boolean);
  const tokensB = nameB.split(' ').filter(Boolean);
  if (tokensA.length < 2 || tokensB.length < 2) return false;

  const lastA = tokensA[tokensA.length - 1];
  const lastB = tokensB[tokensB.length - 1];
  if (lastA !== lastB) return false;

  const firstA = tokensA[0];
  const firstB = tokensB[0];

  if (isInitialToken(firstA) && !isInitialToken(firstB)) {
    return firstB.startsWith(firstA);
  }
  if (isInitialToken(firstB) && !isInitialToken(firstA)) {
    return firstA.startsWith(firstB);
  }
  if (firstA === firstB) {
    return true;
  }

  return false;
}

function getWarNameForRecord(rec) {
  if (!rec) return '';
  if (rec.nomeGuerra) return cleanNameForDup(rec.nomeGuerra);
  const mat = String(rec.re || rec.mat || '').trim();
  if (mat && Array.isArray(efetivoList)) {
    const ef = efetivoList.find(p => String(p.matricula || '').trim() === mat);
    if (ef && ef.nomeGuerra) return cleanNameForDup(ef.nomeGuerra);
  }
  const nomeNorm = cleanNameForDup(rec.nome || '');
  if (!nomeNorm) return '';
  const parts = nomeNorm.split(' ').filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : '';
}

function matchesWarName(queryNorm, warNameNorm) {
  if (!queryNorm || !warNameNorm) return false;
  if (queryNorm === warNameNorm) return true;
  const qTokens = queryNorm.split(' ').filter(Boolean);
  const wTokens = warNameNorm.split(' ').filter(Boolean);
  if (qTokens.length === 1 && wTokens.length === 1) {
    return wTokens[0] === qTokens[0] || wTokens[0].startsWith(qTokens[0]);
  }
  return namesMatchStrict(queryNorm, warNameNorm);
}

function findDuplicateRecord(data) {
  const matNorm = String(data.re || '').trim().toLowerCase();
  const nomeNorm = cleanNameForDup(data.nome || '');
  const postoNorm = String(data.posto || '').trim().toLowerCase();

  return records.find(r => {
    if (data.id && r.id === data.id) return false;

    const rMat = String(r.re || r.mat || '').trim().toLowerCase();
    if (matNorm && rMat && matNorm === rMat) return true;
    if (matNorm && rMat && matNorm !== rMat) return false;

    const rNome = cleanNameForDup(r.nome || '');
    const rWar = getWarNameForRecord(r);
    const rPosto = String(r.posto || '').trim().toLowerCase();

    if (!nomeNorm) return false;

    const matchesFull = rNome ? namesMatchStrict(nomeNorm, rNome) : false;
    const matchesWar = rWar ? matchesWarName(nomeNorm, rWar) : false;
    if (!matchesFull && !matchesWar) return false;

    if (postoNorm && rPosto && postoNorm !== rPosto) return false;

    return true;
  }) || null;
}

function formatRecordShortSummary(rec) {
  if (rec.situacaoTaf === 'AUSENTE') {
    return 'Situação: AUSENTE';
  }
  if (rec.situacaoTaf === 'NAO_AVALIADO') {
    const p = rec.parecerTexto || formatParecerNaoAvaliado(rec.parecerTipo, rec.parecerDetalhe);
    return `Situação: NÃO AVALIADO (${p})`;
  }
  return `Média ${formatPt(rec.mediaFinal, 2)} (${rec.statusLabel}) · ` +
    `Braços: ${formatPt(rec.pontuacoes?.braco ?? 0, 1)} | ` +
    `Abd: ${formatPt(rec.pontuacoes?.abdominal ?? 0, 1)} | ` +
    `Corrida: ${formatPt(rec.pontuacoes?.corrida ?? 0, 1)}`;
}

function buildRecordPayload(data, calc, nowIso) {
  const baseFields = {
    ataId: currentAtaId || '',
    posto: data.posto,
    nome: data.nome,
    re: data.re,
    mat: data.re
  };

  if (data.situacaoTaf !== 'AVALIADO') {
    const isAusente = data.situacaoTaf === 'AUSENTE';
    const parecerTexto = isAusente
      ? 'AUSENTE'
      : formatParecerNaoAvaliado(data.parecerTipo, data.parecerDetalhe);

    return {
      ...baseFields,
      situacaoTaf: data.situacaoTaf,
      parecerTipo: isAusente ? 'AUSENTE' : data.parecerTipo,
      parecerDetalhe: isAusente ? '' : data.parecerDetalhe,
      parecerTexto,
      idade: data.idade,
      sexo: data.sexo,
      faixaEtaria: '',
      modalidadeBraco: '',
      bracoValor: null,
      abdominal: null,
      corrida: null,
      obs: data.obs,
      somaNotas: 0,
      mediaFinal: 0,
      isApto: false,
      statusLabel: parecerTexto,
      pontuacoes: { braco: 0, abdominal: 0, corrida: 0 },
      updatedAt: nowIso
    };
  }

  return {
    ...baseFields,
    situacaoTaf: 'AVALIADO',
    parecerTipo: '',
    parecerDetalhe: '',
    parecerTexto: calc.statusLabel,
    idade: data.idade,
    sexo: data.sexo,
    faixaEtaria: data.faixaEtaria,
    modalidadeBraco: calc.modalidadeBraco,
    bracoValor: data.bracoValor,
    abdominal: data.abdominal,
    corrida: data.corrida,
    obs: data.obs,
    somaNotas: calc.somaNotas,
    mediaFinal: calc.mediaFinal,
    isApto: calc.isApto,
    statusLabel: calc.statusLabel,
    pontuacoes: {
      braco: calc.detalhes.braco.pontos,
      abdominal: calc.detalhes.abdominal.pontos,
      corrida: calc.detalhes.corrida.pontos
    },
    updatedAt: nowIso
  };
}

function saveOrUpdateRecord(data, calc, existingId = '') {
  if (!guardAtaWrite('salvar ou editar lançamentos')) return;

  const nowIso = new Date().toISOString();
  const recordPayload = buildRecordPayload(data, calc, nowIso);

  const feedbackMsg = data.situacaoTaf === 'AUSENTE'
    ? 'Registrado como AUSENTE na Ata.'
    : data.situacaoTaf === 'NAO_AVALIADO'
      ? `Registrado como NÃO AVALIADO (${recordPayload.parecerTexto}).`
      : `Média ${formatPt(calc.mediaFinal, 2)} (${calc.statusLabel}).`;

  if (existingId) {
    const idx = records.findIndex(r => r.id === existingId);
    if (idx !== -1) {
      records[idx] = { ...records[idx], ...recordPayload };
      sortRecordsBySeniority();
      saveRecords();
      syncRecordToFirebase(records[idx]);
      resetForm(false);
      renderAll();
      showToast(`Registro atualizado · ${feedbackMsg}`);
      return;
    }
  }

  const newRecord = {
    id: `taf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ...recordPayload,
    createdAt: nowIso
  };

  records.push(newRecord);
  sortRecordsBySeniority();
  saveRecords();
  syncRecordToFirebase(newRecord);
  resetForm(false);
  renderAll();
  showToast(`Lançado na Ata · ${feedbackMsg}`);
}

let pendingDuplicateSubmission = null;

function openDuplicateConfirmModal(dupRecord, data, calc) {
  if (!guardAtaWrite('lançar registros')) return;

  pendingDuplicateSubmission = { dupId: dupRecord.id, data, calc };
  const modal = document.getElementById('duplicate-confirm-modal');
  const descEl = document.getElementById('duplicate-modal-desc');
  const existingSummaryEl = document.getElementById('duplicate-existing-summary');
  const newSummaryEl = document.getElementById('duplicate-new-summary');

  if (!modal || !descEl || !existingSummaryEl || !newSummaryEl) {
    saveOrUpdateRecord(data, calc, dupRecord.id);
    return;
  }

  const fullName = `${data.posto ? data.posto + ' ' : ''}${data.nome}`;
  const matText = data.re ? ` (Matrícula ${data.re})` : '';
  descEl.textContent = `O registro de ${fullName}${matText} já consta na Ata.`;

  existingSummaryEl.textContent = formatRecordShortSummary(dupRecord);

  if (data.situacaoTaf === 'AUSENTE') {
    newSummaryEl.textContent = 'Situação: AUSENTE';
  } else if (data.situacaoTaf === 'NAO_AVALIADO') {
    newSummaryEl.textContent = `Situação: NÃO AVALIADO (${data.parecerTexto})`;
  } else {
    newSummaryEl.textContent =
      `Média ${formatPt(calc.mediaFinal, 2)} (${calc.statusLabel}) · ` +
      `Braços: ${formatPt(calc.detalhes.braco.pontos, 1)} | ` +
      `Abd: ${formatPt(calc.detalhes.abdominal.pontos, 1)} | ` +
      `Corrida: ${formatPt(calc.detalhes.corrida.pontos, 1)}`;
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDuplicateConfirmModal() {
  pendingDuplicateSubmission = null;
  const modal = document.getElementById('duplicate-confirm-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function confirmDuplicateOverwrite() {
  if (!guardAtaWrite('sobrescrever registros')) return;
  if (!pendingDuplicateSubmission) return;
  const { dupId, data, calc } = pendingDuplicateSubmission;
  closeDuplicateConfirmModal();
  saveOrUpdateRecord(data, calc, dupId);
}

function confirmDuplicateKeepBoth() {
  if (!guardAtaWrite('adicionar registros')) return;
  if (!pendingDuplicateSubmission) return;
  const { data, calc } = pendingDuplicateSubmission;
  closeDuplicateConfirmModal();
  saveOrUpdateRecord(data, calc, '');
}

function checkLiveDuplicateWarning() {
  const banner = document.getElementById('duplicate-live-warning');
  const detailEl = document.getElementById('duplicate-live-detail');
  const editBtn = document.getElementById('duplicate-live-edit-btn');
  if (!banner || !detailEl || !editBtn) return;

  const data = readFormValues();
  if (data.id || (!data.nome && !data.re)) {
    banner.classList.add('hidden');
    return;
  }

  const dup = findDuplicateRecord(data);
  if (!dup) {
    banner.classList.add('hidden');
    return;
  }

  const existingFull = `${dup.posto ? dup.posto + ' ' : ''}${dup.nome}`;
  detailEl.textContent = `Registrado na Ata: ${existingFull} · ${formatRecordShortSummary(dup)}`;
  editBtn.onclick = () => editRecord(dup.id);
  editBtn.disabled = isAtaEncerrada;
  banner.classList.remove('hidden');
}

function handleFormSubmit(event) {
  event.preventDefault();
  if (!guardAtaWrite('salvar lançamentos')) return;

  try {
    const data = readFormValues();

    if (!data.nome) {
      showToast('Informe o Nome do(a) militar antes de lançar na Ata.', 'error');
      document.getElementById('militar-nome').focus();
      return;
    }

    if (data.situacaoTaf === 'NAO_AVALIADO') {
      if (data.parecerTipo === 'Outros' && !data.parecerDetalhe) {
        showToast('Especifique o motivo em "Outros" para registrar como Não avaliado.', 'error');
        document.getElementById('parecer-outros-detalhe')?.focus();
        return;
      }
      if (!data.id) {
        const dup = findDuplicateRecord(data);
        if (dup) {
          openDuplicateConfirmModal(dup, data, null);
          return;
        }
      }
      saveOrUpdateRecord(data, null, data.id);
      return;
    }

    if (data.situacaoTaf === 'AUSENTE') {
      if (!data.id) {
        const dup = findDuplicateRecord(data);
        if (dup) {
          openDuplicateConfirmModal(dup, data, null);
          return;
        }
      }
      saveOrUpdateRecord(data, null, data.id);
      return;
    }

    if (data.idade === null || !Number.isFinite(data.idade) || data.idade < 15 || data.idade > 90) {
      showToast('Informe a Idade (anos) do(a) militar antes de lançar na Ata.', 'error');
      document.getElementById('militar-idade').focus();
      return;
    }

    const hasAnyResult =
      data.bracoValor !== null ||
      data.abdominal !== null ||
      data.corrida !== null;

    if (!hasAnyResult) {
      showToast('Informe os resultados das provas antes de lançar na Ata.', 'error');
      return;
    }

    const calc = calcularAvaliacaoTAF(data);

    if (!data.id) {
      const dup = findDuplicateRecord(data);
      if (dup) {
        openDuplicateConfirmModal(dup, data, calc);
        return;
      }
    }

    saveOrUpdateRecord(data, calc, data.id);
  } catch (err) {
    console.error('Erro ao salvar registro:', err);
    showToast('Ocorreu um erro ao salvar o registro na Ata.', 'error');
  }
}

function editRecord(id) {
  if (!guardAtaWrite('editar lançamentos')) return;

  const rec = records.find(r => r.id === id);
  if (!rec) return;

  document.getElementById('edit-id').value = rec.id;
  document.getElementById('militar-posto').value = rec.posto || '';
  document.getElementById('militar-nome').value = rec.nome || '';
  document.getElementById('militar-re').value = rec.re || rec.mat || '';
  document.getElementById('militar-idade').value = rec.idade ?? '';
  document.getElementById('militar-obs').value = rec.obs || '';

  const situacao = ['NAO_AVALIADO', 'AUSENTE'].includes(rec.situacaoTaf) ? rec.situacaoTaf : 'AVALIADO';
  setSituacaoTafSelecionada(situacao);

if (situacao === 'NAO_AVALIADO') {
    const selParecer = document.getElementById('parecer-nao-avaliado');
    const rawTipo = String(rec.parecerTipo || '').trim().toUpperCase();
    const rawTexto = String(rec.parecerTexto || '').trim().toUpperCase();
    const validOpts = ['DISP. ESFORÇO FÍSICO', 'LTIP', 'FÉRIAS', 'OUTROS'];

    let escolhido = '';
    if (validOpts.includes(rawTipo)) {
      escolhido = rawTipo;
    } else if (validOpts.includes(rawTexto)) {
      escolhido = rawTexto;
    } else if (rec.parecerDetalhe || rawTexto) {
      escolhido = 'OUTROS';
    }

    if (selParecer) selParecer.value = escolhido;

    const detEl = document.getElementById('parecer-outros-detalhe');
    if (detEl) {
      const detalheLimpo = String(rec.parecerDetalhe || '').trim();
      const candidatoDetalhe = detalheLimpo || (escolhido === 'OUTROS' ? rawTexto : '');
      detEl.value = candidatoDetalhe.toUpperCase() === 'OUTROS' ? '' : candidatoDetalhe;
    }
  }

  currentFaixaEtaria = rec.faixaEtaria || getAgeGroupFromAge(rec.idade);
  const badge = document.getElementById('faixa-auto-badge');
  if (badge) {
    badge.textContent = rec.idade ? `Faixa: ${currentFaixaEtaria}` : 'Faixa: autom.';
  }

  const radioSexo = document.querySelector(`input[name="sexo"][value="${rec.sexo || 'Masculino'}"]`);
  if (radioSexo) radioSexo.checked = true;

  onProtocolOrAgeChange();
  onSituacaoTafChange();

  const modVal = resolveModalidadeBraco(rec.sexo || 'Masculino', currentFaixaEtaria, rec.modalidadeBraco);
  const radioMod = document.querySelector(`input[name="modalidade-braco"][value="${modVal}"]`);
  if (radioMod && !radioMod.disabled) radioMod.checked = true;

  document.getElementById('prova-braco').value = rec.bracoValor ?? '';
  document.getElementById('prova-abdominal').value = rec.abdominal ?? '';
  document.getElementById('prova-corrida').value = rec.corrida ?? '';

  document.getElementById('form-title').textContent = 'Editar lançamento';
  document.getElementById('editing-badge').classList.remove('hidden');
  document.getElementById('btn-submit').textContent = 'Salvar alterações';

  switchView('lancar');
  if (situacao === 'AVALIADO') {
    onArmModalityChange();
  } else {
    recalculateLive();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast(`Editando ${rec.posto ? rec.posto + ' ' : ''}${rec.nome}.`, 'info');
}

function deleteRecord(id) {
  if (!guardAtaWrite('excluir lançamentos')) return;

  const rec = records.find(r => r.id === id);
  if (!rec) return;
  records = records.filter(r => r.id !== id);
  if (document.getElementById('edit-id').value === id) {
    resetForm(false);
  }
  saveRecords();
  deleteRecordFromFirebase(id);
  renderAll();
  showToast(`Registro de "${rec.nome}" removido da Ata.`, 'info');
}

function requestClearAll() {
  if (!guardAtaWrite('limpar lançamentos')) return;

  if (records.length === 0) {
    showToast('A Ata já está vazia.', 'info');
    return;
  }
  if (!pendingClearAll) {
    pendingClearAll = true;
    showToast('Clique em "Limpar Ata" novamente em até 5 segundos para confirmar.', 'error');
    setTimeout(() => {
      pendingClearAll = false;
    }, 5000);
    return;
  }
  pendingClearAll = false;
  const idsToDelete = records.map(r => r.id);
  records = [];
  saveRecords();
  idsToDelete.forEach(id => deleteRecordFromFirebase(id));
  resetForm(false);
  renderAll();
  showToast('Todos os lançamentos da Ata foram removidos.', 'info');
}

function resetForm(notify = false) {
  document.getElementById('edit-id').value = '';
  document.getElementById('militar-posto').value = '';
  document.getElementById('militar-nome').value = '';
  document.getElementById('militar-re').value = '';
  document.getElementById('militar-idade').value = '';
  document.getElementById('prova-braco').value = '';
  document.getElementById('prova-abdominal').value = '';
  document.getElementById('prova-corrida').value = '';
  document.getElementById('militar-obs').value = '';

  setSituacaoTafSelecionada('AVALIADO');
  const selParecer = document.getElementById('parecer-nao-avaliado');
  if (selParecer) selParecer.value = '';
  const detEl = document.getElementById('parecer-outros-detalhe');
  if (detEl) detEl.value = '';
  document.getElementById('outros-especificar-wrap')?.classList.add('hidden');

  currentFaixaEtaria = 'Até 25';
  const badge = document.getElementById('faixa-auto-badge');
  if (badge) badge.textContent = 'Faixa: autom.';

  const dupBanner = document.getElementById('duplicate-live-warning');
  if (dupBanner) dupBanner.classList.add('hidden');

  document.getElementById('form-title').textContent = 'Novo lançamento';
  document.getElementById('editing-badge').classList.add('hidden');
  document.getElementById('btn-submit').textContent = 'Lançar na Ata';

  onProtocolOrAgeChange();
  onSituacaoTafChange();
  checkLiveDuplicateWarning();
  applyLockToControls();
  if (notify) showToast('Campos limpos.', 'info');
}

function getSelectedSemestre() {
  const el = document.querySelector('input[name="ata-semestre"]:checked');
  return el && el.value === '1º Semestre' ? '1º Semestre' : '2º Semestre';
}

function setSelectedSemestre(sem) {
  const val = sem === '1º Semestre' ? '1º Semestre' : '2º Semestre';
  const radio = document.querySelector(`input[name="ata-semestre"][value="${val}"]`);
  if (radio) radio.checked = true;
}

function buildAtaTitle(semestre) {
  if (currentAtaDoc?.titulo) return String(currentAtaDoc.titulo).trim().toUpperCase();
  return `ATA DE CONCLUSÃO DO TAF - ${semestre.toUpperCase()}`;
}

function saveAtaMeta() {
  if (isAtaEncerrada) {
    updatePrintHeader();
    return;
  }
  try {
    const semestre = getSelectedSemestre();
    const meta = {
      ataId: currentAtaId || '',
      om: getElValueSafe('ata-om', ''),
      semestre,
      numero: buildAtaTitle(semestre),
      data: getElValueSafe('ata-data', ''),
      comissao: getElValueSafe('ata-comissao', '')
    };
    localStorage.setItem(getScopedStorageKey(ATA_META_KEY), JSON.stringify(meta));
    updatePrintHeader();
  } catch (err) {
    console.error('Erro ao salvar cabeçalho da Ata:', err);
  }
}

function applyAtaDocToFormAndHeader(docData) {
  if (!docData) return;
  currentAtaDoc = docData;

  const omVal = docData.om || docData.unidade || docData.bpmrv || '';
  if (omVal) {
    const omEl = document.getElementById('ata-om');
    if (omEl) omEl.value = omVal;
  }

  const semSource = docData.semestre || docData.numero || docData.titulo || '';
  if (semSource) {
    setSelectedSemestre(String(semSource).includes('1º') ? '1º Semestre' : '2º Semestre');
  }

  const dataVal = docData.data || docData.dataTaf || docData.dataAta || '';
  if (dataVal) {
    const dataEl = document.getElementById('ata-data');
    if (dataEl) dataEl.value = String(dataVal).slice(0, 10);
  }

  const comissaoVal = docData.comissao || docData.comissaoAvaliadora || '';
  if (comissaoVal) {
    const comEl = document.getElementById('ata-comissao');
    if (comEl) comEl.value = comissaoVal;
  }

  updateAtaLockState(docData.status ?? docData.situacao);
  updatePrintHeader();
}

function loadAtaMeta() {
  try {
    const raw = localStorage.getItem(getScopedStorageKey(ATA_META_KEY)) ||
      (!currentAtaId ? null : localStorage.getItem(ATA_META_KEY));
    const today = new Date().toISOString().slice(0, 10);
    if (!raw) {
      setElValueSafe('ata-data', today);
      setSelectedSemestre('2º Semestre');
      return;
    }
    const meta = JSON.parse(raw);
    setElValueSafe('ata-om', meta.om || '');
    let sem = meta.semestre;
    if (!sem && typeof meta.numero === 'string') {
      sem = meta.numero.includes('1º') ? '1º Semestre' : '2º Semestre';
    }
    setSelectedSemestre(sem || '2º Semestre');
    setElValueSafe('ata-data', meta.data || today);
    setElValueSafe('ata-comissao', meta.comissao || '');
  } catch (err) {
    console.warn('Aviso ao carregar cabeçalho da Ata:', err);
  }
}

function getAvaliadosRecords() {
  return records.filter(r => r.situacaoTaf !== 'NAO_AVALIADO' && r.situacaoTaf !== 'AUSENTE');
}

function updatePrintHeader() {
  const om =
    getElValueSafe('ata-om', '').trim() ||
    String(currentAtaDoc?.om || '').trim() ||
    UNIDADE_PADRAO_ATA;
  const semestre = getSelectedSemestre();
  const tituloAta = buildAtaTitle(semestre);
  const dataRaw = getElValueSafe('ata-data', '');
  const comissao = getElValueSafe('ata-comissao', '').trim();

  let dataFmt = '';
  if (dataRaw) {
    const parts = dataRaw.split('-');
    dataFmt = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dataRaw;
  } else {
    dataFmt = new Date().toLocaleDateString('pt-BR');
  }

  const statusTag = isAtaEncerrada ? ' · STATUS: ENCERRADA' : (currentAtaId ? ' · STATUS: ABERTA' : '');
  const printOm = document.getElementById('print-om');
  const printTitulo = document.getElementById('print-ata-titulo');
  const printSub = document.getElementById('print-ata-sub');
  const printSummary = document.getElementById('print-summary-bar');
  const printFooter = document.getElementById('print-footer-date');

  if (printOm) printOm.textContent = String(om).toUpperCase();
  if (printTitulo) printTitulo.textContent = tituloAta;
  if (printSub) {
    printSub.textContent =
      `Data do TAF: ${dataFmt}${comissao ? ` · Comissão Avaliadora: ${comissao}` : ''}${statusTag}`;
  }

  const avaliados = getAvaliadosRecords();
  const aptos = avaliados.filter(r => r.isApto).length;
  const inaptos = avaliados.length - aptos;
  const naoAvaliados = records.filter(r => r.situacaoTaf === 'NAO_AVALIADO').length;
  const ausentes = records.filter(r => r.situacaoTaf === 'AUSENTE').length;

  if (printSummary) {
    printSummary.innerHTML = `
      <div class="k"><b>${avaliados.length}</b><span>Avaliados</span></div>
      <div class="k ok"><b>${aptos}</b><span>Aptos(as)</span></div>
      <div class="k no"><b>${inaptos}</b><span>Inaptos(as)</span></div>
      <div class="k wa"><b>${naoAvaliados}</b><span>Não avaliados</span></div>
      <div class="k mu"><b>${ausentes}</b><span>Ausentes</span></div>
    `;
  }
  if (printFooter) {
    printFooter.textContent = `Documento gerado eletronicamente em ${new Date().toLocaleString('pt-BR')}.`;
  }
}

function prepareAndPrint() {
  updatePrintHeader();
  window.print();
}

function saveRecords() {
  try {
    localStorage.setItem(getScopedStorageKey(STORAGE_KEY), JSON.stringify(records));
  } catch (err) {
    console.error('Falha ao salvar no localStorage:', err);
    showToast('Aviso: não foi possível gravar no armazenamento local.', 'error');
  }
}

function belongsToCurrentAta(item) {
  const recAtaId = String(item?.ataId || '').trim();
  if (currentAtaId) {
    return recAtaId === currentAtaId;
  }
  return !recAtaId;
}

function normalizeLoadedItem(item) {
  const reVal = String(item.re || item.mat || item.MAT || '').trim();
  const ataIdVal = String(item.ataId || currentAtaId || '').trim();
  const situacaoTaf = ['NAO_AVALIADO', 'AUSENTE'].includes(item.situacaoTaf)
    ? item.situacaoTaf
    : 'AVALIADO';

  if (situacaoTaf !== 'AVALIADO') {
    const isAusente = situacaoTaf === 'AUSENTE';
    const parecerTipo = isAusente ? 'AUSENTE' : (item.parecerTipo || 'Disp. Esforço Físico');
    const parecerDetalhe = isAusente ? '' : (item.parecerDetalhe || '');
    const parecerTexto = isAusente
      ? 'AUSENTE'
      : (item.parecerTexto || formatParecerNaoAvaliado(parecerTipo, parecerDetalhe));

    return {
      ...item,
      ataId: ataIdVal,
      re: reVal,
      mat: reVal,
      situacaoTaf,
      parecerTipo,
      parecerDetalhe,
      parecerTexto,
      idade: item.idade !== undefined && item.idade !== null && item.idade !== '' ? Number(item.idade) : null,
      sexo: item.sexo === 'Feminino' ? 'Feminino' : 'Masculino',
      faixaEtaria: '',
      modalidadeBraco: '',
      bracoValor: null,
      abdominal: null,
      corrida: null,
      somaNotas: 0,
      mediaFinal: 0,
      isApto: false,
      statusLabel: parecerTexto,
      pontuacoes: { braco: 0, abdominal: 0, corrida: 0 }
    };
  }

  const sexo = item.sexo === 'Feminino' ? 'Feminino' : 'Masculino';
  const idade = item.idade !== undefined && item.idade !== null && item.idade !== '' ? Number(item.idade) : null;
  const faixaEtaria = Number.isFinite(idade) && idade > 0
    ? getAgeGroupFromAge(idade)
    : (AGE_GROUPS.includes(item.faixaEtaria) ? item.faixaEtaria : 'Até 25');
  const modalidadeBraco = resolveModalidadeBraco(sexo, faixaEtaria, item.modalidadeBraco);
  const bracoValor = item.bracoValor !== undefined ? item.bracoValor : null;

  const calc = calcularAvaliacaoTAF({
    sexo,
    faixaEtaria,
    modalidadeBraco,
    bracoValor,
    abdominal: item.abdominal ?? null,
    corrida: item.corrida ?? null
  });

  return {
    ...item,
    ataId: ataIdVal,
    re: reVal,
    mat: reVal,
    situacaoTaf: 'AVALIADO',
    parecerTipo: '',
    parecerDetalhe: '',
    parecerTexto: calc.statusLabel,
    idade: Number.isFinite(idade) ? idade : null,
    sexo,
    faixaEtaria,
    modalidadeBraco: calc.modalidadeBraco,
    bracoValor,
    somaNotas: calc.somaNotas,
    mediaFinal: calc.mediaFinal,
    isApto: calc.isApto,
    statusLabel: calc.statusLabel,
    pontuacoes: {
      braco: calc.detalhes.braco.pontos,
      abdominal: calc.detalhes.abdominal.pontos,
      corrida: calc.detalhes.corrida.pontos
    }
  };
}

function loadRecords() {
  try {
    const raw = localStorage.getItem(getScopedStorageKey(STORAGE_KEY)) ||
      (!currentAtaId ? null : localStorage.getItem(STORAGE_KEY));
    if (!raw) {
      records = [];
      return;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      records = [];
      return;
    }
    records = parsed
      .filter(item => !currentAtaId || String(item?.ataId || '').trim() === currentAtaId)
      .map(normalizeLoadedItem);
    sortRecordsBySeniority();
  } catch (err) {
    console.error('Erro ao ler localStorage:', err);
    records = [];
  }
}

const POSTO_SENIORITY_RANK = {
  'CELPM': 1, 'CEL': 1,
  'TCPM': 2, 'TC': 2,
  'MAJPM': 3, 'MAJ': 3,
  'CAPPM': 4, 'CAP': 4,
  '1TENPM': 5, '1TEN': 5,
  '2TENPM': 6, '2TEN': 6,
  'ASPOFPM': 7, 'ASP': 7,
  'STPM': 8, 'ST': 8,
  '1SGTPM': 9, '1SGT': 9,
  '2SGTPM': 10, '2SGT': 10,
  '3SGTPM': 11, '3SGT': 11,
  'CBPM': 12, 'CB': 12,
  'SDPM': 13, 'SD': 13,
  'ALSDPM': 14, 'ALSD': 14
};

function getPostoRank(posto) {
  const key = String(posto || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  return POSTO_SENIORITY_RANK[key] ?? 999;
}

function sortEfetivoBySeniority(lista) {
  if (!Array.isArray(lista)) return [];
  return lista.slice().sort((a, b) => {
    const rankA = getPostoRank(a.postoGraduacao || a.graduacaoRaw);
    const rankB = getPostoRank(b.postoGraduacao || b.graduacaoRaw);
    if (rankA !== rankB) return rankA - rankB;

    const cmpNome = String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR');
    if (cmpNome !== 0) return cmpNome;

    return String(a.id || '').localeCompare(String(b.id || ''), 'pt-BR', { numeric: true });
  });
}

function compareRecordsBySeniority(a, b) {
  const rankA = getPostoRank(a.posto);
  const rankB = getPostoRank(b.posto);
  if (rankA !== rankB) return rankA - rankB;

  const dateA = a.createdAt ? Date.parse(a.createdAt) : 0;
  const dateB = b.createdAt ? Date.parse(b.createdAt) : 0;
  if (dateA !== dateB) return dateA - dateB;

  return String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR');
}

function sortRecordsBySeniority() {
  records.sort(compareRecordsBySeniority);
}

function getMilitaresSemSituacao() {
  const efetivoOrdenado = sortEfetivoBySeniority(efetivoList);
  if (!efetivoOrdenado.length) return [];

  const matsLancadas = new Set();
  const nomesLancados = [];

  for (const r of records) {
    const matDigits = String(r.re || r.mat || '').replace(/\D+/g, '');
    const matRaw = String(r.re || r.mat || '').trim().toLowerCase();
    if (matDigits) matsLancadas.add(matDigits);
    if (matRaw) matsLancadas.add(matRaw);

    const nomeNorm = cleanNameForDup(r.nome || '');
    if (nomeNorm) nomesLancados.push(nomeNorm);
  }

  return efetivoOrdenado.filter((p) => {
    const pMatDigits = String(p.matricula || '').replace(/\D+/g, '');
    const pMatRaw = String(p.matricula || '').trim().toLowerCase();
    if ((pMatDigits && matsLancadas.has(pMatDigits)) || (pMatRaw && matsLancadas.has(pMatRaw))) {
      return false;
    }

    const pNomeNorm = cleanNameForDup(p.nome || '');
    if (pNomeNorm && nomesLancados.some((n) => namesMatchStrict(pNomeNorm, n))) {
      return false;
    }

    return true;
  });
}

function renderKPIs() {
  const avaliados = getAvaliadosRecords();
  const total = avaliados.length;
  const mascCount = avaliados.filter(r => r.sexo === 'Masculino').length;
  const femCount = total - mascCount;

  document.getElementById('kpi-total').textContent = String(total);
  document.getElementById('kpi-breakdown').textContent = `${mascCount} Masc · ${femCount} Fem`;

  const naoAvalCount = records.filter(r => r.situacaoTaf === 'NAO_AVALIADO').length;
  const ausentesCount = records.filter(r => r.situacaoTaf === 'AUSENTE').length;
  document.getElementById('kpi-avg-media').textContent = String(naoAvalCount + ausentesCount);
  document.getElementById('kpi-max-name').textContent =
    `${naoAvalCount} Não aval. · ${ausentesCount} ${ausentesCount === 1 ? 'Ausente' : 'Ausentes'}`;

  // 5º Cartão: Sem situação / Pendentes em relação ao efetivo total
  const totalEfetivo = Array.isArray(efetivoList) ? efetivoList.length : 0;
  const pendentesLista = getMilitaresSemSituacao();
  const pendentesCount = pendentesLista.length;
  const definidosNoEfetivo = Math.max(0, totalEfetivo - pendentesCount);
  const pctConcluido = totalEfetivo > 0 ? (definidosNoEfetivo / totalEfetivo) * 100 : 0;

  const kpiPendEl = document.getElementById('kpi-pendentes');
  const kpiPendSubEl = document.getElementById('kpi-pendentes-sub');
  if (kpiPendEl) kpiPendEl.textContent = String(pendentesCount);
  if (kpiPendSubEl) {
    kpiPendSubEl.textContent = totalEfetivo > 0
      ? `${formatPt(pctConcluido, 1)}% concluído · ${definidosNoEfetivo}/${totalEfetivo} lançados`
      : 'Carregando efetivo...';
  }

  if (total === 0) {
    document.getElementById('kpi-aptos').textContent = '0';
    document.getElementById('kpi-aptos-pct').textContent = '0,0% de aprovação';
    document.getElementById('kpi-inaptos').textContent = '0';
    document.getElementById('kpi-inaptos-pct').textContent = '0,0% do efetivo';
    return;
  }

  const aptosCount = avaliados.filter(r => r.isApto).length;
  const inaptosCount = total - aptosCount;

  document.getElementById('kpi-aptos').textContent = String(aptosCount);
  document.getElementById('kpi-aptos-pct').textContent = `${formatPt((aptosCount / total) * 100, 1)}% de aprovação`;
  document.getElementById('kpi-inaptos').textContent = String(inaptosCount);
  document.getElementById('kpi-inaptos-pct').textContent = `${formatPt((inaptosCount / total) * 100, 1)}% do efetivo`;
}

function renderRecordsTable() {
  const search = (document.getElementById('filter-search')?.value || '').trim().toLowerCase();
  const sexoFilter = document.getElementById('filter-sexo')?.value || 'ALL';
  const faixaFilter = document.getElementById('filter-faixa')?.value || 'ALL';
  const statusFilter = document.getElementById('filter-status')?.value || 'ALL';

  const avaliados = getAvaliadosRecords().slice().sort(compareRecordsBySeniority);
  const filtered = avaliados.filter(r => {
    if (sexoFilter !== 'ALL' && r.sexo !== sexoFilter) return false;
    if (faixaFilter !== 'ALL' && r.faixaEtaria !== faixaFilter) return false;
    if (statusFilter === 'APTO' && !r.isApto) return false;
    if (statusFilter === 'INAPTO' && r.isApto) return false;
    if (search) {
      const hay = normalizeText(`${r.posto || ''} ${r.nome || ''} ${getWarNameForRecord(r)} ${r.re || ''} ${r.idade || ''} ${r.obs || ''} ${r.sexo || ''} ${r.faixaEtaria || ''}`);
      if (!hay.includes(normalizeText(search))) return false;
    }
    return true;
  });

  const tbody = document.getElementById('records-tbody');
  const cards = document.getElementById('records-cards');
  const empty = document.getElementById('records-empty');
  document.getElementById('records-count').textContent = `${filtered.length} de ${avaliados.length}`;
  if (!filtered.length) {
    tbody.innerHTML = ''; cards.innerHTML = '';
    empty.classList.remove('hidden');
    document.getElementById('records-empty-text').textContent = avaliados.length
      ? 'Nenhum resultado para esses filtros.' : 'Nenhum militar avaliado lançado ainda.';
    return;
  }
  empty.classList.add('hidden');

  const cell = (val, pts, unit, pre = '') => val === null || val === undefined
    ? '<span class="mut">—</span>'
    : `<div class="tc">${pre ? `<small>${pre}</small>` : ''}<b class="num" style="white-space:nowrap;">${val}${unit}</b><em class="${pts >= 7 ? 'g' : ''}" style="white-space:nowrap;display:inline-block;">Nota ${formatPt(pts, 1)}</em></div>`;

  const rows = [], list = [];
  filtered.forEach((r, i) => {
    const full = escapeHtml(`${r.posto ? r.posto + ' ' : ''}${r.nome}`);
    const mat = r.re || r.mat || '';
    const idade = r.idade !== null && r.idade !== undefined ? `${r.idade} anos` : '—';
    const st = r.isApto ? 'ok' : 'no';
    const mod = r.modalidadeBraco === 'barra' ? 'Barra fixa' : 'Apoio';
    const p = r.pontuacoes || {};
    const c1 = cell(r.bracoValor, p.braco ?? 0, ' rep.', mod),
          c2 = cell(r.abdominal, p.abdominal ?? 0, ' rep.', 'Abdominal'),
          c3 = cell(r.corrida, p.corrida ?? 0, 'm', 'Corrida');
    const idx = String(i + 1).padStart(2, '0');
    const info = `${mat ? 'Mat. ' + escapeHtml(mat) : ''}${mat && r.obs ? ', ' : ''}${r.obs ? escapeHtml(r.obs) : ''}`;
const acts = isAtaEncerrada
  ? `<div style="display:flex;justify-content:center;align-items:center;width:100%;"><span class="chip" style="white-space:nowrap;">Somente leitura</span></div>`
  : `<button type="button" class="btn sm" onclick="editRecord('${r.id}')">Editar</button>` +
    (pendingDeleteId === r.id
      ? `<button type="button" class="btn sm dsolid" onclick="requestDeleteRecord('${r.id}')">Confirmar exclusão</button>`
      : `<button type="button" class="btn sm danger" onclick="requestDeleteRecord('${r.id}')">Excluir</button>`);
    rows.push(`<tr><td class="num mut">${idx}</td><td><b>${full}</b><small class="blk">${info}</small></td>
      <td><span class="chip">${escapeHtml(r.sexo)}</span><small class="blk">${idade}, ${escapeHtml(r.faixaEtaria)}</small></td>
      <td>${c1}</td><td>${c2}</td><td>${c3}</td>
      <td class="num r">${formatPt(r.somaNotas, 1)}<small class="blk">de 30,0</small></td>
      <td class="num r ${st}t"><b>${formatPt(r.mediaFinal, 2)}</b></td>
      <td><span class="st ${st}">${r.statusLabel}</span></td>
      <td class="${isAtaEncerrada ? 'noprint' : 'noprint r'}" style="${isAtaEncerrada ? 'text-align:center;' : ''}"><div class="acts" style="${isAtaEncerrada ? 'justify-content:center;width:100%;' : ''}">${acts}</div></td></tr>`);
    list.push(`<article class="rc ${st}"><header><span class="num mut">${idx}</span><div><b>${full}</b><small class="blk">${info}</small></div><span class="st ${st}">${r.statusLabel}</span></header>
      <div class="chips"><span class="chip">${escapeHtml(r.sexo)}</span><span class="chip">${idade}</span><span class="chip">${escapeHtml(r.faixaEtaria)}</span></div>
      <div class="tri">${c1}${c2}${c3}</div>
      <footer><div><small>Média final</small><b class="num ${st}t">${formatPt(r.mediaFinal, 2)}</b></div><div class="acts">${acts}</div></footer></article>`);
  });
  tbody.innerHTML = rows.join('');
  cards.innerHTML = list.join('');
}

function renderAusenciaSections() {
  const naoAvaliados = records.filter(r => r.situacaoTaf === 'NAO_AVALIADO').sort(compareRecordsBySeniority);
  const ausentes = records.filter(r => r.situacaoTaf === 'AUSENTE').sort(compareRecordsBySeniority);

  const renderGrupo = (lista, tbodyId, countId, emptyId, subtitleSuffix, badgeClass) => {
    const tbody = document.getElementById(tbodyId);
    const countEl = document.getElementById(countId);
    const emptyEl = document.getElementById(emptyId);
    if (!tbody) return;

    if (countEl) countEl.textContent = `${lista.length} registro(s) — ${subtitleSuffix}`;
    if (!lista.length) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');

    tbody.innerHTML = lista.map((r, idx) => {
      const col1 = escapeHtml(`${r.posto ? r.posto + ' ' : ''}${r.nome || ''}`.trim());
      const col2 = escapeHtml((r.re || r.mat || '').trim() || '—');
      const parecerVal = r.situacaoTaf === 'AUSENTE'
        ? 'AUSENTE'
        : (r.parecerTexto || formatParecerNaoAvaliado(r.parecerTipo, r.parecerDetalhe));
      const col3 = escapeHtml(String(parecerVal || '').toUpperCase());
      const obsLine = r.obs ? `<small class="blk">Obs.: ${escapeHtml(r.obs)}</small>` : '';

const acts = isAtaEncerrada
  ? `<div style="display:flex;justify-content:center;align-items:center;width:100%;"><span class="chip" style="white-space:nowrap;">Somente leitura</span></div>`
  : `<button type="button" class="btn sm" onclick="editRecord('${r.id}')">Editar</button>` +
    (pendingDeleteId === r.id
      ? `<button type="button" class="btn sm dsolid" onclick="requestDeleteRecord('${r.id}')">Confirmar exclusão</button>`
      : `<button type="button" class="btn sm danger" onclick="requestDeleteRecord('${r.id}')">Excluir</button>`);

      return `<tr>
        <td class="num mut col-ord">${String(idx + 1).padStart(2, '0')}</td>
        <td class="col-nome"><b>${col1}</b>${obsLine}</td>
        <td class="num col-mat">${col2}</td>
        <td class="col-parecer"><span class="chip ${badgeClass}">${col3}</span></td>
        <td class="noprint r col-acoes"><div class="acts">${acts}</div></td>
      </tr>`;
    }).join('');
  };

  renderGrupo(
    naoAvaliados,
    'nao-avaliados-tbody',
    'nao-avaliados-count',
    'nao-avaliados-empty',
    'dispensa médica comprovada ou caso fortuito / força maior',
    'amber'
  );
  renderGrupo(
    ausentes,
    'ausentes-tbody',
    'ausentes-count',
    'ausentes-empty',
    'não compareceram ao TAF',
    'rose'
  );
}

function renderReferenceTable() {
  const isMasc = currentRefProtocol === 'Masculino';
  const rows = isMasc ? PROTOCOLO_MASCULINO : PROTOCOLO_FEMININO;
  const heads = isMasc ? ['Corrida (m)', 'Apoio (36 anos ou mais)', 'Barra fixa', 'Abdominal'] : ['Corrida (m)', 'Apoio', 'Abdominal'];
  const n = heads.length;
  document.getElementById('reference-table-wrapper').innerHTML = `<table class="rt"><thead><tr>
    ${heads.map(h => `<th>${h}</th>`).join('')}${AGE_GROUPS.map(a => `<th class="age">${a}</th>`).join('')}</tr></thead><tbody>
    ${rows.map(row => `<tr>${row.map((v, k) => k < n
      ? `<td class="key${k === n - 1 ? ' last' : ''}">${v}</td>`
      : `<td class="${v === 10 ? 'top' : v >= 7 ? 'pass' : v === 0 ? 'zero' : ''}">${formatPt(v, v % 1 === 0 ? 0 : 1)}</td>`).join('')}</tr>`).join('')}
    </tbody></table>`;
}

const VIEWS = ['lancar', 'ata', 'tabelas'];
function switchView(name) {
  if (!VIEWS.includes(name)) name = 'lancar';
  VIEWS.forEach(v => {
    const viewEl = document.getElementById('view-' + v);
    if (viewEl) viewEl.classList.toggle('on', v === name);
    document.querySelectorAll(`[data-tab="${v}"]`).forEach(b => b.classList.toggle('on', v === name));
  });
  if (name === 'tabelas') renderReferenceTable();
  window.scrollTo({ top: 0 });
  if (typeof updateTopoAtaButton === 'function') updateTopoAtaButton();
}

function setReferenceProtocol(protocol) {
  currentRefProtocol = protocol;
  document.getElementById('btn-ref-masculino').classList.toggle('on', protocol === 'Masculino');
  document.getElementById('btn-ref-feminino').classList.toggle('on', protocol === 'Feminino');
  renderReferenceTable();
}

let pendingDeleteId = null, pendingDeleteTimer = null;
function requestDeleteRecord(id) {
  if (!guardAtaWrite('excluir lançamentos')) return;
  clearTimeout(pendingDeleteTimer);
  if (pendingDeleteId === id) { pendingDeleteId = null; deleteRecord(id); return; }
  pendingDeleteId = id;
  pendingDeleteTimer = setTimeout(() => { pendingDeleteId = null; renderRecordsTable(); renderAusenciaSections(); }, 4000);
  renderRecordsTable();
  renderAusenciaSections();
}

function renderExtras() {
  const avaliados = getAvaliadosRecords();
  const t = avaliados.length, a = avaliados.filter(r => r.isApto).length;
  document.getElementById('kpi-bar').style.width = t ? `${(a / t) * 100}%` : '0%';
  const n = document.getElementById('nav-count');
  n.textContent = records.length;
  n.classList.toggle('hidden', !records.length);
}

function exportAtaExcel() {
  if (records.length === 0) {
    showToast('Não há registros na Ata para gerar a planilha Excel.', 'error');
    return;
  }

  if (typeof XLSX === 'undefined') {
    showToast('Biblioteca Excel não carregada. Verifique sua conexão com a internet.', 'error');
    return;
  }

  const orderedAll = records.slice().sort(compareRecordsBySeniority);
  const avaliados = orderedAll.filter(r => r.situacaoTaf !== 'NAO_AVALIADO' && r.situacaoTaf !== 'AUSENTE');
  const naoAvaliados = orderedAll.filter(r => r.situacaoTaf === 'NAO_AVALIADO');
  const ausentes = orderedAll.filter(r => r.situacaoTaf === 'AUSENTE');

  const wb = XLSX.utils.book_new();

  const avaliadosRows = avaliados.map(r => {
    const fullName = `${r.posto ? r.posto + ' ' : ''}${r.nome}`.trim().toUpperCase();
    const matricula = (r.re || r.mat || '').trim() || '-';
    const idade = r.idade !== null && r.idade !== undefined ? Number(r.idade) : '-';

    const isBarra = r.modalidadeBraco === 'barra';
    const hasBraco = r.bracoValor !== null && r.bracoValor !== undefined;

    const barraRep = isBarra && hasBraco ? Number(r.bracoValor) : '-';
    const barraPts = isBarra && hasBraco ? formatPt(r.pontuacoes?.braco ?? 0, 2) : '-';

    const apoioRep = !isBarra && hasBraco ? Number(r.bracoValor) : '-';
    const apoioPts = !isBarra && hasBraco ? formatPt(r.pontuacoes?.braco ?? 0, 2) : '-';

    const hasAbd = r.abdominal !== null && r.abdominal !== undefined;
    const abdRep = hasAbd ? Number(r.abdominal) : '-';
    const abdPts = hasAbd ? formatPt(r.pontuacoes?.abdominal ?? 0, 2) : '-';

    const hasCorrida = r.corrida !== null && r.corrida !== undefined;
    const corridaPercurso = hasCorrida ? Number(r.corrida) : '-';
    const corridaPts = hasCorrida ? formatPt(r.pontuacoes?.corrida ?? 0, 2) : '-';

    const totalPontos = formatPt(r.mediaFinal, 2);
    const parecer = r.statusLabel;

    return [
      fullName,
      matricula,
      idade,
      barraRep,
      barraPts,
      apoioRep,
      apoioPts,
      abdRep,
      abdPts,
      corridaPercurso,
      corridaPts,
      totalPontos,
      parecer
    ];
  });

  const wsAta = XLSX.utils.aoa_to_sheet(avaliadosRows.length ? avaliadosRows : [['-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-']]);
  wsAta['!cols'] = [
    { wch: 46 }, { wch: 13 }, { wch: 8 }, { wch: 8 }, { wch: 9 },
    { wch: 8 }, { wch: 9 }, { wch: 8 }, { wch: 9 }, { wch: 10 },
    { wch: 9 }, { wch: 10 }, { wch: 11 }
  ];
  XLSX.utils.book_append_sheet(wb, wsAta, 'ATA_TAF');

  if (naoAvaliados.length > 0) {
    const naoAvaliadosRows = naoAvaliados.map(r => {
      const fullName = `${r.posto ? r.posto + ' ' : ''}${r.nome}`.trim().toUpperCase();
      const matricula = (r.re || r.mat || '').trim() || '-';
      const parecer = (r.parecerTexto || formatParecerNaoAvaliado(r.parecerTipo, r.parecerDetalhe)).toUpperCase();
      return [fullName, matricula, parecer];
    });
    const wsNaoAvaliados = XLSX.utils.aoa_to_sheet(naoAvaliadosRows);
    wsNaoAvaliados['!cols'] = [{ wch: 46 }, { wch: 15 }, { wch: 36 }];
    XLSX.utils.book_append_sheet(wb, wsNaoAvaliados, 'NAO_AVALIADOS');
  }

  if (ausentes.length > 0) {
    const ausentesRows = ausentes.map(r => {
      const fullName = `${r.posto ? r.posto + ' ' : ''}${r.nome}`.trim().toUpperCase();
      const matricula = (r.re || r.mat || '').trim() || '-';
      return [fullName, matricula, 'AUSENTE'];
    });
    const wsAusentes = XLSX.utils.aoa_to_sheet(ausentesRows);
    wsAusentes['!cols'] = [{ wch: 46 }, { wch: 15 }, { wch: 16 }];
    XLSX.utils.book_append_sheet(wb, wsAusentes, 'AUSENTES');
  }

  const suffix = currentAtaId ? `_${currentAtaId}` : '';
  XLSX.writeFile(wb, `ATA_TAF${suffix}_${new Date().toISOString().slice(0, 10)}.xlsx`);
  showToast('Planilha Excel gerada com abas separadas (ATA_TAF, Não Avaliados e Ausentes).');
}

/* =====================================================================
 *  exportAtaWord()  —  gera um .docx REAL (OpenXML) idêntico ao Modelo_de_ATA_TAF.docx
 *  - Sem bibliotecas externas (inclui um mini-empacotador ZIP "store")
 *  - Medidas extraídas do modelo (em twips: 1 cm = 567 twips, 1 pt = 20 twips)
 *      Página A4 paisagem 16840 x 11907 | margens sup/inf 680, esq/dir 567
 *      Tabela principal: colunas 5922·991·648·1001·698·1001·698·1001·698·869·698·687·778
 *      Células: margens 60/80/60/80, borda 0,75pt (sz 6), altura mínima 170, fonte 8,5pt
 *      Estilos: meta-line, membro-line, ata-main-title, sec-title, local-data-line, sig-*
 * ===================================================================== */

/* ---------- mini ZIP (método "store", sem compressão) ---------- */
function _zipStore(files) {
  const enc = new TextEncoder();
  const crcTable = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  const crc32 = (buf) => {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  };

  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

  const chunks = [];
  const central = [];
  let offset = 0;

  files.forEach(({ name, data }) => {
    const nameBytes = enc.encode(name);
    const bytes = typeof data === 'string' ? enc.encode(data) : data;
    const crc = crc32(bytes);

    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true);
    lh.setUint16(4, 20, true);
    lh.setUint16(6, 0x0800, true);
    lh.setUint16(8, 0, true);
    lh.setUint16(10, dosTime, true);
    lh.setUint16(12, dosDate, true);
    lh.setUint32(14, crc, true);
    lh.setUint32(18, bytes.length, true);
    lh.setUint32(22, bytes.length, true);
    lh.setUint16(26, nameBytes.length, true);
    lh.setUint16(28, 0, true);
    chunks.push(new Uint8Array(lh.buffer), nameBytes, bytes);

    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(8, 0x0800, true);
    ch.setUint16(10, 0, true);
    ch.setUint16(12, dosTime, true);
    ch.setUint16(14, dosDate, true);
    ch.setUint32(16, crc, true);
    ch.setUint32(20, bytes.length, true);
    ch.setUint32(24, bytes.length, true);
    ch.setUint16(28, nameBytes.length, true);
    ch.setUint16(30, 0, true);
    ch.setUint16(32, 0, true);
    ch.setUint16(34, 0, true);
    ch.setUint16(36, 0, true);
    ch.setUint32(38, 0, true);
    ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), nameBytes);

    offset += 30 + nameBytes.length + bytes.length;
  });

  const cdSize = central.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(4, 0, true);
  end.setUint16(6, 0, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  end.setUint16(20, 0, true);

  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
}

/* ---------- partes fixas do pacote .docx (estilos copiados do modelo) ---------- */
const _DOCX_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
  'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';

const _DOCX_CONTENT_TYPES = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
  '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
  '<Default Extension="xml" ContentType="application/xml"/>' +
  '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
  '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
  '<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>' +
  '</Types>';

const _DOCX_RELS = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
  '</Relationships>';

const _DOCX_DOC_RELS = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
  '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>' +
  '</Relationships>';

const _DOCX_SETTINGS = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  `<w:settings ${_DOCX_NS}>` +
  '<w:zoom w:percent="100"/>' +
  '<w:defaultTabStop w:val="708"/>' +
  '<w:characterSpacingControl w:val="doNotCompress"/>' +
  '<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat>' +
  '<w:themeFontLang w:val="pt-BR"/>' +
  '<w:decimalSymbol w:val=","/><w:listSeparator w:val=";"/>' +
  '</w:settings>';

const _DOCX_STYLES = (() => {
  const pStyle = (id, spacing, jc, rpr) =>
    `<w:style w:type="paragraph" w:customStyle="1" w:styleId="${id}"><w:name w:val="${id}"/><w:basedOn w:val="Normal"/>` +
    ((spacing || jc) ? `<w:pPr>${spacing ? `<w:spacing ${spacing}/>` : ''}${jc ? `<w:jc w:val="${jc}"/>` : ''}</w:pPr>` : '') +
    `<w:rPr>${rpr}</w:rPr></w:style>`;
  const sz = (n) => `<w:sz w:val="${n}"/><w:szCs w:val="${n}"/>`;

  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    `<w:styles ${_DOCX_NS}>` +
    '<w:docDefaults><w:rPrDefault><w:rPr>' +
    '<w:rFonts w:ascii="Times New Roman" w:eastAsia="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>' +
    '<w:lang w:val="pt-BR" w:eastAsia="pt-BR" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:rPr>' + sz(24) + '</w:rPr></w:style>' +
    '<w:style w:type="character" w:default="1" w:styleId="Fontepargpadro"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/><w:unhideWhenUsed/></w:style>' +
    '<w:style w:type="table" w:default="1" w:styleId="Tabelanormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/>' +
    '<w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>' +
    '<w:style w:type="numbering" w:default="1" w:styleId="Semlista"><w:name w:val="No List"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/></w:style>' +
    pStyle('meta-line', 'w:after="40"', null, sz(19)) +
    pStyle('membro-line', 'w:after="30"', null, sz(19)) +
    pStyle('ata-main-title', 'w:before="160" w:after="160"', 'center', '<w:b/><w:bCs/><w:spacing w:val="4"/>' + sz(20)) +
    pStyle('sec-title', 'w:before="280" w:after="80"', null, '<w:b/><w:bCs/><w:caps/>' + sz(20)) +
    pStyle('local-data-line', 'w:after="760"', 'right', sz(20)) +
    pStyle('sig-nome', 'w:after="40"', null, sz(19)) +
    pStyle('sig-funcao', 'w:after="20"', null, sz(19)) +
    pStyle('sig-mat', null, null, sz(19)) +
    '<w:style w:type="character" w:styleId="Forte"><w:name w:val="Strong"/><w:basedOn w:val="Fontepargpadro"/><w:uiPriority w:val="22"/><w:qFormat/><w:rPr><w:b/><w:bCs/></w:rPr></w:style>' +
    '<w:style w:type="paragraph" w:styleId="NormalWeb"><w:name w:val="Normal (Web)"/><w:basedOn w:val="Normal"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/>' +
    '<w:pPr><w:spacing w:before="100" w:beforeAutospacing="1" w:after="100" w:afterAutospacing="1"/></w:pPr></w:style>' +
    '</w:styles>';
})();

/* ===================================================================== */

function exportAtaWord() {
  if (records.length === 0) {
    showToast('Não há registros na Ata para gerar o documento Word.', 'error');
    return;
  }

  const orderedAll = records.slice().sort(compareRecordsBySeniority);
  const avaliados = orderedAll.filter(r => r.situacaoTaf !== 'NAO_AVALIADO' && r.situacaoTaf !== 'AUSENTE');
  const naoAvaliados = orderedAll.filter(r => r.situacaoTaf === 'NAO_AVALIADO');
  const ausentes = orderedAll.filter(r => r.situacaoTaf === 'AUSENTE');

  /* ---------- utilitários XML ---------- */
  const esc = (val) => String(val ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const COLOR = '<w:color w:val="000000"/>';

  // Run para parágrafos com estilo (meta-line, membro-line, sig-*, títulos...)
  const runS = (text, { strong = false, underline = false } = {}) =>
    `<w:r><w:rPr>${strong ? '<w:rStyle w:val="Forte"/>' : ''}${COLOR}${underline ? '<w:u w:val="single"/>' : ''}</w:rPr>` +
    `<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;

  // Parágrafo com estilo
  const pS = (style, runs, jc) =>
    `<w:p><w:pPr><w:pStyle w:val="${style}"/>${jc ? `<w:jc w:val="${jc}"/>` : ''}<w:rPr>${COLOR}</w:rPr></w:pPr>${runs || ''}</w:p>`;

  // Parágrafo "espaçador" (NormalWeb com altura exata do modelo)
  const spacer = (line, szHalfPt, withNbsp) => {
    const szX = szHalfPt ? `<w:sz w:val="${szHalfPt}"/><w:szCs w:val="${szHalfPt}"/>` : '';
    return `<w:p><w:pPr><w:pStyle w:val="NormalWeb"/>` +
      `<w:spacing w:before="0" w:beforeAutospacing="0" w:after="0" w:afterAutospacing="0" w:line="${line}" w:lineRule="atLeast"/>` +
      `<w:rPr>${COLOR}${szX}</w:rPr></w:pPr>` +
      (withNbsp ? `<w:r><w:rPr>${COLOR}${szX}</w:rPr><w:t>\u00A0</w:t></w:r>` : '') +
      `</w:p>`;
  };

  // Células de tabela: fonte 8,5pt (sz 17), Times New Roman
  const rprT = (bold) =>
    `<w:rPr><w:rFonts w:eastAsia="Times New Roman"/>${bold ? '<w:b/><w:bCs/>' : ''}${COLOR}<w:sz w:val="17"/><w:szCs w:val="17"/></w:rPr>`;

  const pT = (lines, { jc = null, bold = false } = {}) => {
    const arr = Array.isArray(lines) ? lines : [lines];
    const runs = arr.map((ln, i) =>
      `<w:r>${rprT(bold)}${i > 0 ? '<w:br/>' : ''}<w:t xml:space="preserve">${esc(ln)}</w:t></w:r>`
    ).join('');
    const empty = arr.length === 1 && arr[0] === '' ;
    return `<w:p><w:pPr>${jc ? `<w:jc w:val="${jc}"/>` : ''}${rprT(bold)}</w:pPr>${empty ? '' : runs}</w:p>`;
  };

  const bordersXml = (val, sz) =>
    '<w:tcBorders>' + ['top', 'left', 'bottom', 'right'].map(s =>
      `<w:${s} w:val="${val}"${sz ? ` w:sz="${sz}" w:space="0" w:color="000000"` : ''}/>`).join('') + '</w:tcBorders>';
  const B_LINE = bordersXml('single', 6);
  const B_NIL = bordersXml('nil');

  const marXml = (t, l, b, r) =>
    `<w:tcMar><w:top w:w="${t}" w:type="dxa"/><w:left w:w="${l}" w:type="dxa"/><w:bottom w:w="${b}" w:type="dxa"/><w:right w:w="${r}" w:type="dxa"/></w:tcMar>`;

  const tc = ({ w, span = 1, vm = null, brd = '', shd = false, mar = '', va = 'center', paras }) =>
    `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>` +
    (span > 1 ? `<w:gridSpan w:val="${span}"/>` : '') +
    (vm === 'restart' ? '<w:vMerge w:val="restart"/>' : vm === 'cont' ? '<w:vMerge/>' : '') +
    brd +
    (shd ? '<w:shd w:val="clear" w:color="auto" w:fill="FFFFFF"/>' : '') +
    mar +
    `<w:vAlign w:val="${va}"/></w:tcPr>${paras}</w:tc>`;

  const tblLook = '<w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/>';
  const cellMar15 = '<w:tblCellMar><w:top w:w="15" w:type="dxa"/><w:left w:w="15" w:type="dxa"/><w:bottom w:w="15" w:type="dxa"/><w:right w:w="15" w:type="dxa"/></w:tblCellMar>';
  const tblBorders4 = '<w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(s =>
    `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="auto"/>`).join('') + '</w:tblBorders>';

  const sum = (arr) => arr.reduce((a, b) => a + b, 0);

  /* ---------- formatação de membros (modelo: posto em negrito, quadro normal, 1º nome em negrito) ---------- */
  const formatRoleTitle = (rawRole, fallbackRole) => {
    const clean = String(rawRole || fallbackRole || 'Membro').trim();
    if (!clean) return 'Membro';
    const up = clean.toUpperCase();
    if (up === 'PRESIDENTE') return 'Presidente';
    if (up === 'MEMBRO') return 'Membro';
    return clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();
  };

  const splitPostoQuadroNome = (txt) => {
    const toks = String(txt || '').trim().split(/\s+/).filter(Boolean);
    const rankRe = /^(\d+[ºo°]?|CEL|TEN|MAJ|CAP|ST|SUBTEN|SGT|SD|CB|ASP|CAD|AL)$/i;
    let i = 0;
    const rank = [];
    while (i < toks.length - 1 && i < 3 && rankRe.test(toks[i])) rank.push(toks[i++]);
    let quadro = '';
    if (rank.length && i < toks.length - 1 && /^Q[A-Z]{2,5}$/i.test(toks[i])) quadro = toks[i++];
    return { posto: rank.join(' '), quadro, nome: toks.slice(i).join(' ') };
  };

  const parseMembro = (m, fallbackRole) => {
    if (!m) return null;

    if (typeof m === 'string') {
      const raw = m.trim();
      if (!raw) return null;
      const parts = raw.split(/\s*(?:–|-|\|)\s*/).map(s => s.trim()).filter(Boolean);
      let role = fallbackRole;
      if (parts.length > 1) {
        const last = parts[parts.length - 1].toUpperCase();
        if (last.includes('PRESIDENTE') || last.includes('MEMBRO') || last.length <= 25) role = parts.pop();
      }
      let mat = '';
      if (parts.length > 1 && /^\d{5,}$/.test(parts[parts.length - 1])) mat = parts.pop();
      const full = parts.join(' ').trim();
      if (!full) return null;
      const sp = splitPostoQuadroNome(full);
      return { ...sp, mat, funcao: String(role || fallbackRole || 'MEMBRO').trim() };
    }

    const posto = String(m.posto || m.postoGraduacao || m.graduacao || '').trim();
    const quadro = String(m.quadro || '').trim();
    const nome = String(m.nome || m.nomeCompleto || '').trim();
    const mat = String(m.matricula || m.re || m.mat || '').trim();
    const funcao = String(m.funcao || m.cargo || m.papel || fallbackRole).trim();
    if (!posto && !nome && !mat) return null;
    return { posto, quadro, nome, mat, funcao };
  };

  // Linha da comissão: "MAJ QOPM KLEBER DE SOUZA OLIVEIRA - 36675021 - PRESIDENTE"
  const membroLineXml = (mm) => {
    let runs = '';
    if (mm.posto) runs += runS(mm.posto + ' ', { strong: true });
    if (mm.quadro) runs += runS(mm.quadro + ' ');
    if (mm.nome) {
      const tk = mm.nome.split(/\s+/).filter(Boolean);
      runs += runS(tk[0], { strong: true });
      if (tk.length > 1) runs += runS(' ' + tk.slice(1).join(' ') + ' ');
      else runs += runS(' ');
    }
    const tail = [mm.mat, String(mm.funcao || '').toUpperCase()].filter(Boolean).join(' - ');
    if (tail) runs += runS('- ' + tail);
    return pS('membro-line', runs);
  };

  /* ---------- cabeçalho do documento ---------- */
  const doc = currentAtaDoc || {};
  const omRaw =
    getElValueSafe('ata-om', '').trim() ||
    String(doc.om || doc.unidade || '').trim() ||
    'Batalhão de Polícia Militar Rodoviária - BPMRV';
  const omDisplay = (omRaw.toUpperCase().includes('BPMRV') ? omRaw : `${omRaw} - BPMRV`).toUpperCase();

  const semestre = getSelectedSemestre();
  const anoRef = String(doc.ano || doc.anoReferencia || '').trim() ||
    String(getElValueSafe('ata-data', '').match(/(20\d{2})/)?.[1] || '') ||
    String(new Date().getFullYear());

  const periodoRaw =
    String(doc.periodoAplicacao || doc.dataAplicacao || doc.periodo || doc.data || getElValueSafe('ata-data', '') || '').trim();

  let periodoFmt = '';
  if (periodoRaw) {
    const isoMatch = periodoRaw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoMatch) {
      periodoFmt = `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
    } else {
      periodoFmt = periodoRaw;
      if (!/\b20\d{2}\b/.test(periodoFmt)) periodoFmt = `${periodoFmt} ${anoRef}`.trim();
    }
  } else {
    periodoFmt = `NOVEMBRO/DEZEMBRO ${anoRef}`;
  }
  periodoFmt = periodoFmt.toUpperCase();

  /* ---------- comissão ---------- */
  const membros = [];
  const rawComissao = doc.comissao;

  if (Array.isArray(rawComissao) && rawComissao.length > 0) {
    rawComissao.forEach((m, idx) => {
      const mm = parseMembro(m, idx === 0 ? 'PRESIDENTE' : 'MEMBRO');
      if (mm) membros.push(mm);
    });
  } else if (rawComissao && typeof rawComissao === 'object') {
    const pres = rawComissao.presidente || doc.presidente;
    const m1 = rawComissao.membro1 || rawComissao.primeiroMembro || doc.membro1;
    const m2 = rawComissao.membro2 || rawComissao.segundoMembro || doc.membro2;
    [[pres, 'PRESIDENTE'], [m1, 'MEMBRO'], [m2, 'MEMBRO']].forEach(([obj, role]) => {
      const mm = parseMembro(obj, role);
      if (mm) membros.push(mm);
    });
  }

  if (membros.length === 0) {
    const comText = String((typeof rawComissao === 'string' ? rawComissao : '') || getElValueSafe('ata-comissao', '')).trim();
    if (comText) {
      comText.split(/\r?\n|;|\s*\|\s*/).forEach((chunk, idx) => {
        const mm = parseMembro(chunk, idx === 0 ? 'PRESIDENTE' : 'MEMBRO');
        if (mm) membros.push(mm);
      });
    }
  }

  if (membros.length === 0) {
    membros.push(
      { posto: 'CAP', quadro: 'QOPM', nome: 'KLEBER DE SOUZA OLIVEIRA', mat: '36675021', funcao: 'PRESIDENTE' },
      { posto: 'ST', quadro: 'QPPM', nome: 'VALDOIR ROBERTO DIAS', mat: '117421022', funcao: 'MEMBRO' },
      { posto: '2º SGT', quadro: 'QPPM', nome: 'LEDONEY FERREIRA B. DA SILVA', mat: '99961021', funcao: 'MEMBRO' }
    );
  }

  const tituloCentral = String(doc.tituloConclusao || doc.tituloAta || '').trim() ||
    `ATA DE CONCLUSÃO DO TAF - (${String(semestre).toUpperCase()}/${anoRef})`;

  const topXml =
    pS('meta-line', runS('UNIDADE:', { strong: true }) + runS(' ' + omDisplay)) +
    pS('meta-line', runS('DATA DA APLICAÇÃO DO TAF:', { strong: true }) + runS(' ' + periodoFmt)) +
    pS('meta-line', '') +
    pS('meta-line', runS('MEMBROS DA COMISSÃO:', { strong: true })) +
    membros.map(membroLineXml).join('') +
    spacer(240, null, true) +
    pS('ata-main-title', runS(tituloCentral, { underline: true })) +
    spacer(240, null, true) +
    pS('sec-title', runS('1. RESULTADO'));

  /* ---------- tabela principal (colunas do modelo) ---------- */
  // Grade do modelo (soma 15690), esticada a 100% da largura útil (15706), como o Word faz no modelo
  const G0 = [5922, 991, 648, 1001, 698, 1001, 698, 1001, 698, 869, 698, 687, 778];
  const G = G0.map(w => Math.round(w * (16840 - 567 * 2) / sum(G0)));
  G[0] += (16840 - 567 * 2) - sum(G);
  const wSpan = (from, n) => sum(G.slice(from, from + n));

  const hdrCell = (from, n, lines, vm) => tc({
    w: wSpan(from, n), span: n, vm, brd: B_LINE, shd: !(vm === 'cont'),
    mar: vm === 'cont' ? '' : marXml(60, 80, 60, 80),
    paras: vm === 'cont' ? pT([''], { bold: true }) : pT(lines, { jc: 'center', bold: true })
  });
  const hdrRow = (cells) => `<w:tr><w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>${cells}</w:tr>`;

  const headerRows =
    hdrRow(
      hdrCell(0, 1, ['Posto / Grad. / Nome'], 'restart') +
      hdrCell(1, 1, ['Matrícula'], 'restart') +
      hdrCell(2, 1, ['Idade', '(anos)'], 'restart') +
      hdrCell(3, 8, ['Exercícios'], null) +
      hdrCell(11, 1, ['Total', 'pontos'], 'restart') +
      hdrCell(12, 1, ['Parecer'], 'restart')
    ) +
    hdrRow(
      hdrCell(0, 1, [''], 'cont') + hdrCell(1, 1, [''], 'cont') + hdrCell(2, 1, [''], 'cont') +
      hdrCell(3, 2, ['Flexão na Barra'], null) +
      hdrCell(5, 2, ['Flexão de Braço', 'sobre o solo'], null) +
      hdrCell(7, 2, ['Abdominal', 'Carl-up ou', 'Remador'], null) +
      hdrCell(9, 2, ['Corrida', '(12 minutos)'], null) +
      hdrCell(11, 1, [''], 'cont') + hdrCell(12, 1, [''], 'cont')
    ) +
    hdrRow(
      hdrCell(0, 1, [''], 'cont') + hdrCell(1, 1, [''], 'cont') + hdrCell(2, 1, [''], 'cont') +
      hdrCell(3, 1, ['Nº', 'Repetições'], null) + hdrCell(4, 1, ['Pontos'], null) +
      hdrCell(5, 1, ['Nº', 'Repetições'], null) + hdrCell(6, 1, ['Pontos'], null) +
      hdrCell(7, 1, ['Nº', 'Repetições'], null) + hdrCell(8, 1, ['Pontos'], null) +
      hdrCell(9, 1, ['Percurso'], null) + hdrCell(10, 1, ['Pontos'], null) +
      hdrCell(11, 1, [''], 'cont') + hdrCell(12, 1, [''], 'cont')
    );

  const dataCell = (i, text, left) => tc({
    w: G[i], brd: B_LINE, mar: marXml(60, 80, 60, 80),
    paras: pT(String(text ?? ''), { jc: left ? null : 'center' })
  });
  const dataRow = (cells) => `<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="170"/></w:trPr>${cells}</w:tr>`;

  const avaliadosRows = (avaliados.length ? avaliados : [null]).map(r => {
    if (!r) {
      return dataRow(tc({
        w: sum(G), span: 13, brd: B_LINE, mar: marXml(60, 80, 60, 80),
        paras: pT('Nenhum militar avaliado registrado.', { jc: 'center' })
      }));
    }
    const fullName = `${r.posto ? r.posto + ' ' : ''}${r.nome}`.trim().toUpperCase();
    const matricula = (r.re || r.mat || '').trim() || '-';
    const idade = r.idade !== null && r.idade !== undefined ? r.idade : '-';

    const isBarra = r.modalidadeBraco === 'barra';
    const hasBraco = r.bracoValor !== null && r.bracoValor !== undefined;
    const barraRep = isBarra && hasBraco ? r.bracoValor : '-';
    const barraPts = isBarra && hasBraco ? formatPt(r.pontuacoes?.braco ?? 0, 2) : '-';
    const apoioRep = !isBarra && hasBraco ? r.bracoValor : '-';
    const apoioPts = !isBarra && hasBraco ? formatPt(r.pontuacoes?.braco ?? 0, 2) : '-';

    const hasAbd = r.abdominal !== null && r.abdominal !== undefined;
    const abdRep = hasAbd ? r.abdominal : '-';
    const abdPts = hasAbd ? formatPt(r.pontuacoes?.abdominal ?? 0, 2) : '-';

    const hasCorrida = r.corrida !== null && r.corrida !== undefined;
    const corridaPercurso = hasCorrida ? r.corrida : '-';
    const corridaPts = hasCorrida ? formatPt(r.pontuacoes?.corrida ?? 0, 2) : '-';

    const totalPontos = formatPt(r.mediaFinal, 2);
    const parecer = (r.statusLabel || '').toUpperCase();

    const vals = [fullName, matricula, idade, barraRep, barraPts, apoioRep, apoioPts, abdRep, abdPts,
      corridaPercurso, corridaPts, totalPontos, parecer];
    return dataRow(vals.map((v, i) => dataCell(i, v, i === 0)).join(''));
  }).join('');

  const mainTableXml =
    `<w:tbl><w:tblPr><w:tblW w:w="${sum(G)}" w:type="dxa"/><w:tblLayout w:type="fixed"/>${cellMar15}${tblLook}</w:tblPr>` +
    `<w:tblGrid>${G.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>` +
    headerRows + avaliadosRows + '</w:tbl>';

  /* ---------- legenda do parecer (tabela sem bordas do modelo) ---------- */
  const LG = [943, 3743, 937];
  const rprLeg = `<w:rPr><w:rFonts w:eastAsia="Times New Roman"/>${COLOR}<w:sz w:val="19"/><w:szCs w:val="19"/></w:rPr>`;
  const pLeg = (txt) => `<w:p><w:pPr>${rprLeg}</w:pPr>${txt ? `<w:r>${rprLeg}<w:t xml:space="preserve">${esc(txt)}</w:t></w:r>` : ''}</w:p>`;

  const legendXml =
    `<w:tbl><w:tblPr><w:tblW w:w="${sum(LG)}" w:type="dxa"/><w:tblLayout w:type="fixed"/>${cellMar15}${tblLook}</w:tblPr>` +
    `<w:tblGrid>${LG.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>` +
    '<w:tr>' +
    tc({ w: LG[0], vm: 'restart', brd: B_NIL, mar: marXml(20, 0, 20, 320), va: 'top', paras: pLeg('Parecer:') }) +
    tc({ w: LG[1], brd: B_NIL, mar: marXml(20, 0, 20, 80), va: 'top', paras: pLeg('Até 6,9 pontos ...................................................') }) +
    tc({ w: LG[2], brd: B_NIL, mar: marXml(20, 160, 20, 80), va: 'top', paras: pLeg('INAPTO') }) +
    '</w:tr><w:tr>' +
    tc({ w: LG[0], vm: 'cont', brd: B_NIL, paras: pLeg('') }) +
    tc({ w: LG[1], brd: B_NIL, mar: marXml(20, 0, 20, 80), va: 'top', paras: pLeg('De 7,0 a 10,0pontos ............................................') }) +
    tc({ w: LG[2], brd: B_NIL, mar: marXml(20, 160, 20, 80), va: 'top', paras: pLeg('APTO') }) +
    '</w:tr></w:tbl>';

  /* ---------- tabelas 2 e 3 (larguras do modelo) ---------- */
  const buildSubTable = (grid, rows) => {
    const head = '<w:tr><w:trPr><w:trHeight w:val="170"/><w:tblHeader/></w:trPr>' +
      ['Posto / Grad. / Nome', 'Matrícula', 'Parecer'].map((t, i) =>
        tc({ w: grid[i], paras: pT(t, { jc: 'center', bold: true }) })).join('') + '</w:tr>';
    const body = rows.map(([nome, mat, parecer]) =>
      '<w:tr><w:trPr><w:trHeight w:val="170"/></w:trPr>' +
      tc({ w: grid[0], paras: pT(nome) }) +
      tc({ w: grid[1], paras: pT(mat, { jc: 'center' }) }) +
      tc({ w: grid[2], paras: pT(parecer, { jc: 'center' }) }) + '</w:tr>').join('');
    return `<w:tbl><w:tblPr><w:tblW w:w="${sum(grid)}" w:type="dxa"/>${tblBorders4}<w:tblLayout w:type="fixed"/>${cellMar15}${tblLook}</w:tblPr>` +
      `<w:tblGrid>${grid.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${head}${body}</w:tbl>`;
  };

  let extraXml = '';

  if (naoAvaliados.length > 0) {
    const rows = naoAvaliados.map(r => [
      `${r.posto ? r.posto + ' ' : ''}${r.nome}`.trim().toUpperCase(),
      (r.re || r.mat || '').trim() || '-',
      (r.parecerTexto || formatParecerNaoAvaliado(r.parecerTipo, r.parecerDetalhe)).toUpperCase()
    ]);
    extraXml +=
      pS('sec-title', '') +
      pS('sec-title', runS('2. POLICIAIS MILITARES QUE NÃO FORAM AVALIADOS (AFASTAMENTOS REGULAMENTARES)')) +
      buildSubTable([4819, 1986, 3444], rows);
  }

  if (ausentes.length > 0) {
    const rows = ausentes.map(r => [
      `${r.posto ? r.posto + ' ' : ''}${r.nome}`.trim().toUpperCase(),
      (r.re || r.mat || '').trim() || '-',
      'AUSENTE'
    ]);
    extraXml +=
      pS('sec-title', '') +
      pS('sec-title', runS('3. POLICIAIS MILITARES QUE NÃO REALIZARAM O TAF')) +
      buildSubTable([4819, 1982, 3442], rows);
  }

  /* ---------- data e assinaturas ---------- */
  const mesesPt = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const hoje = new Date();
  const localDataLinha = `Campo Grande - MS, ${hoje.getDate()} de ${mesesPt[hoje.getMonth()]} de ${hoje.getFullYear()}.`;

  const PAGE_W = 16840 - 567 * 2; // largura útil = 15706
  const nSig = Math.max(membros.length, 1);
  const sigW = Math.floor(PAGE_W / nSig);
  const sigGrid = Array.from({ length: nSig }, (_, i) => (i === nSig - 1 ? PAGE_W - sigW * (nSig - 1) : sigW));

  const sigCells = membros.map((mm, i) => {
    // Modelo: "MAJ" (negrito) + " PM KLEBER DE SOUZA OLIVEIRA"
    const nomeUp = String(mm.nome || '').toUpperCase();
    const pmTag = /\bPM$/i.test(mm.posto || '') ? '' : 'PM ';
    let nomeRuns = '';
    if (mm.posto) nomeRuns += runS(mm.posto, { strong: true });
    nomeRuns += runS(` ${pmTag}${nomeUp}`.replace(/\s+$/, ''));
    const funcao = formatRoleTitle(mm.funcao, i === 0 ? 'Presidente' : 'Membro');
    return tc({
      w: sigGrid[i], brd: B_NIL, mar: marXml(0, 120, 0, 120), va: 'top',
      paras: pS('sig-nome', nomeRuns, 'center') +
        pS('sig-funcao', runS(funcao), 'center') +
        (mm.mat ? pS('sig-mat', runS(mm.mat), 'center') : '')
    });
  }).join('');

  const sigTableXml =
    `<w:tbl><w:tblPr><w:tblW w:w="${PAGE_W}" w:type="dxa"/><w:tblLayout w:type="fixed"/>${cellMar15}${tblLook}</w:tblPr>` +
    `<w:tblGrid>${sigGrid.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>` +
    `<w:tr>${sigCells}</w:tr></w:tbl>`;

  const bottomXml =
    pS('local-data-line', runS(localDataLinha)) +
    spacer(220, 22, true) +
    spacer(220, 22, false) +
    spacer(220, 22, true) +
    sigTableXml +
    '<w:p><w:pPr><w:rPr><w:rFonts w:eastAsia="Times New Roman"/></w:rPr></w:pPr></w:p>';

  // parágrafos de separação entre tabelas (iguais ao modelo; o 2º é oculto)
  const betweenXml =
    '<w:p/>' +
    '<w:p><w:pPr><w:rPr><w:rFonts w:eastAsia="Times New Roman"/><w:vanish/>' + COLOR + '<w:sz w:val="19"/><w:szCs w:val="19"/></w:rPr></w:pPr></w:p>';

  const sectPr =
    '<w:sectPr><w:pgSz w:w="16840" w:h="11907" w:orient="landscape"/>' +
    '<w:pgMar w:top="680" w:right="567" w:bottom="680" w:left="567" w:header="708" w:footer="708" w:gutter="0"/>' +
    '<w:cols w:space="708"/><w:docGrid w:linePitch="360"/></w:sectPr>';

  const documentXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    `<w:document ${_DOCX_NS}><w:body>` +
    topXml + mainTableXml + betweenXml + legendXml + extraXml + bottomXml + sectPr +
    '</w:body></w:document>';

  const blob = _zipStore([
    { name: '[Content_Types].xml', data: _DOCX_CONTENT_TYPES },
    { name: '_rels/.rels', data: _DOCX_RELS },
    { name: 'word/document.xml', data: documentXml },
    { name: 'word/_rels/document.xml.rels', data: _DOCX_DOC_RELS },
    { name: 'word/styles.xml', data: _DOCX_STYLES },
    { name: 'word/settings.xml', data: _DOCX_SETTINGS }
  ]);

  const suffix = currentAtaId ? `_${currentAtaId}` : '';
  downloadBlob(blob, `ATA_TAF${suffix}_${new Date().toISOString().slice(0, 10)}.docx`);
  showToast('Documento Word (.docx) gerado no formato oficial da Ata!');
}
function exportJSON() {
  if (records.length === 0) {
    showToast('Não há registros na Ata para exportar.', 'error');
    return;
  }
  const payload = {
    sistema: 'ATA_TAF_OFICIAL_V5',
    ataId: currentAtaId || '',
    statusAta: isAtaEncerrada ? 'ENCERRADA' : 'ABERTA',
    exportadoEm: new Date().toISOString(),
    cabecalhoAta: {
      om: document.getElementById('ata-om').value,
      semestre: getSelectedSemestre(),
      numero: buildAtaTitle(getSelectedSemestre()),
      data: document.getElementById('ata-data').value,
      comissao: document.getElementById('ata-comissao').value
    },
    registros: records
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const suffix = currentAtaId ? `-${currentAtaId}` : '';
  downloadBlob(blob, `ata-taf-backup${suffix}-${new Date().toISOString().slice(0, 10)}.json`);
  showToast('Backup JSON exportado.');
}

function importJSON(event) {
  if (!guardAtaWrite('importar registros')) {
    event.target.value = '';
    return;
  }

  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(String(e.target?.result || ''));
      const incoming = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.registros)
          ? parsed.registros
          : null;

      if (!incoming) {
        showToast('Formato JSON inválido para importação.', 'error');
        return;
      }

      if (parsed?.cabecalhoAta) {
        if (parsed.cabecalhoAta.om) document.getElementById('ata-om').value = parsed.cabecalhoAta.om;
        if (parsed.cabecalhoAta.semestre) {
          setSelectedSemestre(parsed.cabecalhoAta.semestre);
        } else if (typeof parsed.cabecalhoAta.numero === 'string') {
          setSelectedSemestre(parsed.cabecalhoAta.numero.includes('1º') ? '1º Semestre' : '2º Semestre');
        }
        if (parsed.cabecalhoAta.data) document.getElementById('ata-data').value = parsed.cabecalhoAta.data;
        if (parsed.cabecalhoAta.comissao) document.getElementById('ata-comissao').value = parsed.cabecalhoAta.comissao;
        saveAtaMeta();
      }

      let added = 0;
      for (const item of incoming) {
        const situacaoTaf = ['NAO_AVALIADO', 'AUSENTE'].includes(item.situacaoTaf)
          ? item.situacaoTaf
          : 'AVALIADO';
        const reVal = String(item.re || item.mat || item.MAT || '').trim();

        if (situacaoTaf !== 'AVALIADO') {
          const isAusente = situacaoTaf === 'AUSENTE';
          const parecerTipo = isAusente ? 'AUSENTE' : (item.parecerTipo || 'Disp. Esforço Físico');
          const parecerDetalhe = isAusente ? '' : String(item.parecerDetalhe || '').trim();
          const parecerTexto = isAusente
            ? 'AUSENTE'
            : (item.parecerTexto || formatParecerNaoAvaliado(parecerTipo, parecerDetalhe));

          records.push({
            id: `taf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            ataId: currentAtaId || '',
            posto: String(item.posto || '').trim(),
            nome: String(item.nome || 'Militar não identificado').trim(),
            re: reVal,
            mat: reVal,
            situacaoTaf,
            parecerTipo,
            parecerDetalhe,
            parecerTexto,
            idade: null,
            sexo: item.sexo === 'Feminino' ? 'Feminino' : 'Masculino',
            faixaEtaria: '',
            modalidadeBraco: '',
            bracoValor: null,
            abdominal: null,
            corrida: null,
            obs: String(item.obs || '').trim(),
            somaNotas: 0,
            mediaFinal: 0,
            isApto: false,
            statusLabel: parecerTexto,
            pontuacoes: { braco: 0, abdominal: 0, corrida: 0 },
            createdAt: item.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
          added++;
          continue;
        }

        const sexo = item.sexo === 'Feminino' ? 'Feminino' : 'Masculino';
        const idadeRaw = item.idade === '' || item.idade === null || item.idade === undefined ? null : Number(item.idade);
        const idade = Number.isFinite(idadeRaw) ? idadeRaw : null;
        const faixaEtaria = Number.isFinite(idade) && idade > 0
          ? getAgeGroupFromAge(idade)
          : (AGE_GROUPS.includes(item.faixaEtaria) ? item.faixaEtaria : 'Até 25');
        const modalidadeBraco = resolveModalidadeBraco(sexo, faixaEtaria, item.modalidadeBraco);

        const rawBraco = item.bracoValor !== undefined ? item.bracoValor : (modalidadeBraco === 'barra' ? item.barra : item.apoio);
        const bracoValor = rawBraco === '' || rawBraco === null || rawBraco === undefined ? null : Number(rawBraco);
        const abdominal = item.abdominal === '' || item.abdominal === null || item.abdominal === undefined ? null : Number(item.abdominal);
        const corrida = item.corrida === '' || item.corrida === null || item.corrida === undefined ? null : Number(item.corrida);

        const calc = calcularAvaliacaoTAF({
          sexo,
          faixaEtaria,
          modalidadeBraco,
          bracoValor: Number.isFinite(bracoValor) ? bracoValor : null,
          abdominal: Number.isFinite(abdominal) ? abdominal : null,
          corrida: Number.isFinite(corrida) ? corrida : null
        });

        records.push({
          id: `taf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          ataId: currentAtaId || '',
          posto: String(item.posto || '').trim(),
          nome: String(item.nome || 'Militar não identificado').trim(),
          re: reVal,
          mat: reVal,
          situacaoTaf: 'AVALIADO',
          parecerTipo: '',
          parecerDetalhe: '',
          parecerTexto: calc.statusLabel,
          idade,
          sexo,
          faixaEtaria,
          modalidadeBraco: calc.modalidadeBraco,
          bracoValor: Number.isFinite(bracoValor) ? bracoValor : null,
          abdominal: Number.isFinite(abdominal) ? abdominal : null,
          corrida: Number.isFinite(corrida) ? corrida : null,
          obs: String(item.obs || '').trim(),
          somaNotas: calc.somaNotas,
          mediaFinal: calc.mediaFinal,
          isApto: calc.isApto,
          statusLabel: calc.statusLabel,
          pontuacoes: {
            braco: calc.detalhes.braco.pontos,
            abdominal: calc.detalhes.abdominal.pontos,
            corrida: calc.detalhes.corrida.pontos
          },
          createdAt: item.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        added++;
      }

      sortRecordsBySeniority();
      saveRecords();
      renderAll();
      showToast(`${added} registro(s) importado(s) para a Ata.`);
    } catch (err) {
      console.error('Erro ao importar JSON:', err);
      showToast('Não foi possível ler o arquivo JSON.', 'error');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file, 'utf-8');
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderAll() {
  renderKPIs();
  renderExtras();
  renderRecordsTable();
  renderAusenciaSections();
  updatePrintHeader();
  checkLiveDuplicateWarning();
  applyLockToControls();
}

/**
 * ============================================================================
 * INTEGRAÇÃO FIREBASE FIRESTORE (EFETIVO + ATA SELECIONADA COM CACHE LOCAL)
 * ============================================================================
 */
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyADdSGtfpY21SNo7xjJlXAu9rSLrjeBW2g",
  authDomain: "taf-bpmrv.firebaseapp.com",
  projectId: "taf-bpmrv",
  storageBucket: "taf-bpmrv.firebasestorage.app",
  messagingSenderId: "720035659679",
  appId: "1:720035659679:web:78848a1d6c29b8c5f6c7aa"
};
const ATA_COLLECTION_NAME = 'taf_bpmrv_ata_lancamentos';
const EFETIVO_COLLECTION_NAME = 'taf_bpmrv_efetivo';
const FB_EFETIVO_CACHE_KEY = 'taf_efetivo_cache_v1';

let efetivoList = [];
let dbFirestore = null;
let firebaseConnected = false;

function loadEfetivoCache() {
  try {
    const raw = localStorage.getItem(FB_EFETIVO_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        efetivoList = sortEfetivoBySeniority(parsed);
        return;
      }
    }
  } catch (e) {
    console.warn('Cache de efetivo não disponível.', e);
  }
  efetivoList = [];
}

function saveEfetivoCache() {
  try {
    localStorage.setItem(FB_EFETIVO_CACHE_KEY, JSON.stringify(efetivoList));
  } catch (e) {
    console.warn('Não foi possível salvar cache de efetivo:', e);
  }
}

async function initFirebaseBackground() {
  if (typeof firebase === 'undefined') {
    console.warn('Firebase SDK compat não encontrado no escopo global.');
    return;
  }
  try {
    const appName = 'taf_app_bpmrv';
    const existingApp = firebase.apps.find(a => a.name === appName);
    const app = existingApp || firebase.initializeApp(DEFAULT_FIREBASE_CONFIG, appName);
    dbFirestore = typeof app.firestore === 'function' ? app.firestore() : firebase.firestore(app);
    firebaseConnected = true;

    await Promise.all([
      loadEfetivoFromFirestore(),
      loadAtaMetadataFromFirestore(),
      loadAtaFromFirestore()
    ]);
  } catch (err) {
    console.warn('Erro ao inicializar Firebase em segundo plano:', err);
    firebaseConnected = false;
    dbFirestore = null;
  }
}

async function loadAtaMetadataFromFirestore() {
  if (!firebaseConnected || !dbFirestore || !currentAtaId) return;
  try {
    const docSnap = await dbFirestore.collection(ATAS_COLLECTION_NAME).doc(currentAtaId).get();
    if (docSnap.exists) {
      const data = { id: docSnap.id, ...docSnap.data() };
      applyAtaDocToFormAndHeader(data);
      saveAtaMeta();
      renderAll();
    }
  } catch (err) {
    console.warn('Erro ao carregar dados da Ata no Firestore:', err);
  }
}

function setElValueSafe(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value ?? '';
}

function getElValueSafe(id, fallback = '') {
  const el = document.getElementById(id);
  return el ? (el.value ?? fallback) : fallback;
}

async function loadEfetivoFromFirestore() {
  if (!firebaseConnected || !dbFirestore) return;
  try {
    const snap = await dbFirestore.collection(EFETIVO_COLLECTION_NAME).get();
    if (!snap.empty) {
      efetivoList = sortEfetivoBySeniority(
        snap.docs.map(d => ({ id: d.id, ...d.data() }))
      );
      saveEfetivoCache();
      renderKPIs();
    }
  } catch (err) {
    console.warn('Erro ao carregar efetivo do Firestore:', err);
  }
}

async function syncRecordToFirebase(rec) {
  if (!firebaseConnected || !dbFirestore || !rec?.id) return;
  if (isAtaEncerrada) return;
  try {
    await dbFirestore.collection(ATA_COLLECTION_NAME).doc(rec.id).set({
      ...rec,
      ataId: currentAtaId || rec.ataId || ''
    });
  } catch (err) {
    console.warn('Falha ao salvar registro no Firestore:', err);
  }
}

async function deleteRecordFromFirebase(id) {
  if (!firebaseConnected || !dbFirestore || !id) return;
  if (isAtaEncerrada) return;
  try {
    await dbFirestore.collection(ATA_COLLECTION_NAME).doc(id).delete();
  } catch (err) {
    console.warn('Falha ao excluir registro no Firestore:', err);
  }
}

async function syncAtaToFirebase() {
  if (!firebaseConnected || !dbFirestore) {
    await initFirebaseBackground();
  }
  if (!firebaseConnected || !dbFirestore) {
    showToast('Sem conexão ativa com o Firestore no momento.', 'error');
    return;
  }
  try {
    await loadAtaMetadataFromFirestore();
    if (!isAtaEncerrada && records.length > 0) {
      const batch = dbFirestore.batch();
      for (const r of records) {
        const payload = { ...r, ataId: currentAtaId || r.ataId || '' };
        batch.set(dbFirestore.collection(ATA_COLLECTION_NAME).doc(r.id), payload);
      }
      await batch.commit();
    }
    await loadAtaFromFirestore();
    showToast(isAtaEncerrada
      ? 'Ata ENCERRADA sincronizada em modo somente leitura.'
      : 'Ata sincronizada com o Firestore!');
  } catch (err) {
    console.error('Erro ao sincronizar Ata com o Firestore:', err);
    showToast('Erro ao sincronizar Ata com o Firestore.', 'error');
  }
}

async function loadAtaFromFirestore() {
  if (!firebaseConnected || !dbFirestore) return;
  try {
    let snap;
    if (currentAtaId) {
      snap = await dbFirestore
        .collection(ATA_COLLECTION_NAME)
        .where('ataId', '==', currentAtaId)
        .get();
    } else {
      snap = await dbFirestore.collection(ATA_COLLECTION_NAME).get();
    }

    if (!snap.empty) {
      const remoteItems = snap.docs
        .map(d => normalizeLoadedItem({ id: d.id, ...d.data() }))
        .filter(item => belongsToCurrentAta(item));

      const mapById = new Map();
      for (const r of records) {
        if (belongsToCurrentAta(r)) mapById.set(r.id, r);
      }
      for (const r of remoteItems) {
        mapById.set(r.id, r);
      }

      records = Array.from(mapById.values());
      sortRecordsBySeniority();
      saveRecords();
      renderAll();
    }
  } catch (err) {
    console.warn('Erro ao carregar Ata do Firestore:', err);
  }
}

/**
 * ============================================================================
 * CÁLCULO DINÂMICO DE IDADE POR DATA DE NASCIMENTO (EFETIVO)
 * ============================================================================
 */
function parseBirthDateEfetivo(val) {
  if (!val) return null;
  if (typeof val === 'object' && typeof val.toDate === 'function') {
    const d = val.toDate();
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const str = String(val).trim();
  if (!str) return null;

  const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const y = Number(isoMatch[1]);
    const m = Number(isoMatch[2]) - 1;
    const d = Number(isoMatch[3]);
    const dt = new Date(y, m, d);
    return (dt.getFullYear() === y && dt.getMonth() === m && dt.getDate() === d) ? dt : null;
  }

  const brMatch = str.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (brMatch) {
    const d = Number(brMatch[1]);
    const m = Number(brMatch[2]) - 1;
    const y = Number(brMatch[3]);
    const dt = new Date(y, m, d);
    return (dt.getFullYear() === y && dt.getMonth() === m && dt.getDate() === d) ? dt : null;
  }

  const fallback = new Date(str);
  return Number.isNaN(fallback.getTime()) ? null : fallback;
}

function calcularIdadeEfetivo(policial) {
  const dt = parseBirthDateEfetivo(policial?.dataNascimento);
  if (dt) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - dt.getFullYear();
    const mesDiff = hoje.getMonth() - dt.getMonth();
    if (mesDiff < 0 || (mesDiff === 0 && hoje.getDate() < dt.getDate())) {
      idade--;
    }
    return idade >= 0 ? idade : null;
  }
  if (policial?.idade !== undefined && policial?.idade !== null && policial?.idade !== '') {
    const num = Number(policial.idade);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

function irParaCadastroPolicial(event, id = '') {
  if (event) event.stopPropagation();
  const url = id
    ? `cadastro-policiais.html?edit=${encodeURIComponent(id)}`
    : 'cadastro-policiais.html';
  window.location.href = url;
}

/**
 * ============================================================================
 * MODAL DE PESQUISA E PREENCHIMENTO AUTOMÁTICO DOS CAMPOS DO TAF
 * ============================================================================
 */
function openEfetivoModal() {
  if (!guardAtaWrite('buscar policial para lançar')) return;
  const modal = document.getElementById('efetivo-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  const searchInput = document.getElementById('efetivo-search-input');
  if (searchInput) {
    searchInput.value = '';
    setTimeout(() => searchInput.focus(), 50);
  }
  renderEfetivoModalList();
}

function closeEfetivoModal() {
  const modal = document.getElementById('efetivo-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handleModalBackdropClick(event) {
  if (event.target && event.target.id === 'efetivo-modal') {
    closeEfetivoModal();
  }
}

function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function renderEfetivoModalList() {
  const q = normalizeText(document.getElementById('efetivo-search-input')?.value || '');
  const gradFilter = document.getElementById('efetivo-grad-filter')?.value || 'ALL';
  const box = document.getElementById('efetivo-modal-tbody');
  const countEl = document.getElementById('efetivo-result-count');

  const filtered = sortEfetivoBySeniority(efetivoList).filter(p => {
    if (gradFilter !== 'ALL' && p.postoGraduacao !== gradFilter) return false;
    if (!q) return true;
    const idadeCalc = calcularIdadeEfetivo(p);
    return normalizeText(
      `${p.postoGraduacao || ''} ${p.graduacaoRaw || ''} ${p.nome || ''} ${p.nomeGuerra || ''} ${p.matricula || ''} ${idadeCalc ?? ''}`
    ).includes(q);
  });

  const addBtnHtml = `
    <button type="button" class="btn sm" onclick="irParaCadastroPolicial(event)"
      style="display:inline-flex;align-items:center;gap:5px;background:#eff6ff;border:1px solid #93c5fd;color:#1e3a8a;font-weight:700;padding:6px 10px;border-radius:9px;font-size:11.5px;line-height:1.1;white-space:nowrap;flex-shrink:0;box-shadow:0 1px 2px rgba(15,23,42,0.06);">
      <img src="icone-cad-pol.ico" alt="" style="width:15px;height:15px;object-fit:contain;border-radius:3px;flex-shrink:0;" />
      <span>+ Policial</span>
    </button>`;

  const gradSelect = document.getElementById('efetivo-grad-filter');
  if (gradSelect) {
    let addSlot = document.getElementById('efetivo-add-slot');
    if (!addSlot) {
      addSlot = document.createElement('div');
      addSlot.id = 'efetivo-add-slot';
      gradSelect.insertAdjacentElement('afterend', addSlot);
    }
    addSlot.style.display = 'flex';
    addSlot.style.flexWrap = 'nowrap';
    addSlot.style.alignItems = 'center';
    addSlot.style.justifyContent = 'space-between';
    addSlot.style.gap = '8px';
    addSlot.style.width = '100%';
    addSlot.style.marginTop = '8px';
    addSlot.style.marginBottom = '4px';
    addSlot.innerHTML = addBtnHtml;

    if (countEl) {
      countEl.textContent = `${filtered.length} encontrado(s)`;
      countEl.style.whiteSpace = 'nowrap';
      countEl.style.flexShrink = '0';
      countEl.style.margin = '0';
      countEl.style.fontSize = '11.5px';
      addSlot.appendChild(countEl);
    }
  } else if (countEl) {
    countEl.textContent = `${filtered.length} encontrado(s)`;
  }

  if (!box) return;

  if (!filtered.length) {
    box.innerHTML = `<p class="empty">Nenhum policial encontrado com o filtro informado.</p>`;
    return;
  }

  box.innerHTML = filtered.map(p => {
    const idadeCalc = calcularIdadeEfetivo(p);
    const idadeTexto = idadeCalc !== null ? `${idadeCalc} anos` : 'Idade N/I';
    return `
      <div class="pol" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div onclick="selectPolicialFromModal('${escapeHtml(p.id)}')" style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;cursor:pointer;">
          <span class="num g">${escapeHtml(p.postoGraduacao || '')}</span>
          <span style="min-width:0;">
            <b>${escapeHtml(p.nome || '')}</b>
            <small class="blk">Nome de guerra: ${escapeHtml(p.nomeGuerra || '-')}, matrícula ${escapeHtml(p.matricula || '-')}</small>
            <span class="chip" style="margin-top:4px;display:inline-block;">${idadeTexto}, ${escapeHtml(p.sexo || '-')}</span>
          </span>
        </div>
        <button type="button" class="btn sm" onclick="irParaCadastroPolicial(event, '${escapeHtml(p.id)}')" title="Editar policial">
          Editar
        </button>
      </div>`;
  }).join('');
}

function selectPolicialFromModal(policialId) {
  if (!guardAtaWrite('preencher lançamento')) return;
  const p = efetivoList.find(item => item.id === policialId);
  if (!p) return;

  const postoSelect = document.getElementById('militar-posto');
  if (postoSelect) {
    const matchedOpt = Array.from(postoSelect.options).find(o => o.value === p.postoGraduacao);
    postoSelect.value = matchedOpt ? p.postoGraduacao : '';
  }

  const idadeCalc = calcularIdadeEfetivo(p);
  document.getElementById('militar-nome').value = p.nome || '';
  document.getElementById('militar-re').value = p.matricula || '';
  document.getElementById('militar-idade').value = idadeCalc !== null ? idadeCalc : '';

  const radioSexo = document.querySelector(`input[name="sexo"][value="${p.sexo}"]`);
  if (radioSexo) radioSexo.checked = true;

  onIdadeInput();
  checkLiveDuplicateWarning();
  closeEfetivoModal();
  showToast(`Dados de ${p.postoGraduacao || ''} ${p.nome || ''} enviados para os campos do TAF.`);
}

const FORM_ENTER_ORDER = [
  'militar-posto',
  'militar-nome',
  'militar-re',
  'militar-idade',
  'prova-braco',
  'prova-abdominal',
  'prova-corrida',
  'militar-obs'
];

function isFieldVisuallyAvailable(el) {
  if (!el || el.disabled) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  return el.offsetParent !== null || style.position === 'fixed';
}

function setupEnterFieldNavigation() {
  const form = document.getElementById('taf-form');
  if (!form) return;

  form.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    if (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return;

    const target = event.target;
    if (!target || !target.id) return;

    const idx = FORM_ENTER_ORDER.indexOf(target.id);
    if (idx === -1) return;

    if (idx === FORM_ENTER_ORDER.length - 1) {
      return;
    }

    event.preventDefault();

    for (let i = idx + 1; i < FORM_ENTER_ORDER.length; i++) {
      const nextEl = document.getElementById(FORM_ENTER_ORDER[i]);
      if (isFieldVisuallyAvailable(nextEl)) {
        nextEl.focus();
        if (typeof nextEl.select === 'function' && nextEl.tagName === 'INPUT' && nextEl.type !== 'number') {
          nextEl.select();
        }
        break;
      }
    }
  });
}

function scrollToTopoAta() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateTopoAtaButton() {
  const btn = document.getElementById('btn-topo-ata');
  const ataView = document.getElementById('view-ata');
  if (!btn || !ataView) return;

  const isAtaActive = ataView.classList.contains('on');
  const shouldShow = isAtaActive && window.scrollY > 320;
  btn.classList.toggle('visivel', shouldShow);
}

function scrollToTopoAta() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', updateTopoAtaButton, { passive: true });

function getInitialViewFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const view = String(params.get('view') || params.get('aba') || '').trim().toLowerCase();
    if (VIEWS.includes(view)) return view;
    if (params.get('readonly') === '1') return 'ata';
  } catch (e) {}
  return null;
}

function applyInitialViewFromUrl() {
  const view = getInitialViewFromUrl();
  if (view) switchView(view);
}

window.addEventListener('DOMContentLoaded', () => {
  currentAtaId = getAtaIdFromUrl();
  updateAtaLockState('ABERTA');

  ['militar-posto', 'militar-nome', 'militar-re'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', checkLiveDuplicateWarning);
      el.addEventListener('change', checkLiveDuplicateWarning);
    }
    if (currentAtaId) {
  document.querySelectorAll('a[href="bops.html"]').forEach(a => {
    a.href = `bops.html?ata=${encodeURIComponent(currentAtaId)}`;
  });
}
  });

  setupEnterFieldNavigation();
  loadEfetivoCache();
  loadAtaMeta();
  loadRecords();
  onProtocolOrAgeChange();
  onSituacaoTafChange();
  renderAll();
  renderReferenceTable();
  applyInitialViewFromUrl();
  initFirebaseBackground();
});

/**
 * ============================================================================
 * CALCULADORA INTEGRADA DE DISTÂNCIA DA CORRIDA (400m / 425m + VOLTAS)
 * ============================================================================
 */
let calcVoltasMarcadas = 0;

function openCorridaCalcModal() {
  if (!guardAtaWrite('lançar distância de corrida')) return;
  const modal = document.getElementById('corrida-calc-modal');
  if (!modal) return;
  renderCalcVoltasGrid();
  recalculateCorridaCalc();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => {
    const incEl = document.getElementById('calc-volta-incompleta');
    if (incEl) incEl.focus();
  }, 50);
}

function closeCorridaCalcModal() {
  const modal = document.getElementById('corrida-calc-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handleCorridaCalcBackdropClick(event) {
  if (event.target && event.target.id === 'corrida-calc-modal') {
    closeCorridaCalcModal();
  }
}

function renderCalcVoltasGrid() {
  const grid = document.getElementById('calc-grid-voltas');
  if (!grid) return;
  grid.innerHTML = '';
  for (let i = 1; i <= 8; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isActive = i === calcVoltasMarcadas;
    btn.className = 'vb' + (isActive ? ' on' : '');
    btn.textContent = String(i);
    btn.onclick = () => {
      calcVoltasMarcadas = calcVoltasMarcadas === i ? 0 : i;
      renderCalcVoltasGrid();
      recalculateCorridaCalc();
    };
    grid.appendChild(btn);
  }
}

function getSelectedPistaMeters() {
  const checked = document.querySelector('input[name="calc-pista"]:checked');
  const val = checked ? parseInt(checked.value, 10) : 425;
  return Number.isFinite(val) ? val : 425;
}

function recalculateCorridaCalc() {
  const pista = getSelectedPistaMeters();
  const rawInc = parseInt(document.getElementById('calc-volta-incompleta')?.value, 10);
  const incompleta = Number.isFinite(rawInc) && rawInc > 0 ? rawInc : 0;
  const total = (calcVoltasMarcadas * pista) + incompleta;

  const totalEl = document.getElementById('calc-distancia-total');
  const formulaEl = document.getElementById('calc-formula-resumo');
  if (totalEl) totalEl.textContent = String(total);
  if (formulaEl) {
    formulaEl.textContent = `${calcVoltasMarcadas} volta(s) × ${pista}m${incompleta > 0 ? ` + ${incompleta}m` : ''} = ${total}m`;
  }
}

function resetCorridaCalc() {
  calcVoltasMarcadas = 0;
  const incEl = document.getElementById('calc-volta-incompleta');
  if (incEl) incEl.value = '';
  const p425 = document.getElementById('calc-pista-425');
  if (p425) p425.checked = true;
  renderCalcVoltasGrid();
  recalculateCorridaCalc();
}

function sendDistanciaToTafAndCopy() {
  if (!guardAtaWrite('enviar distância para o lançamento')) return;
  const totalStr = document.getElementById('calc-distancia-total')?.textContent || '0';
  const totalNum = parseInt(totalStr, 10);
  const finalMeters = Number.isFinite(totalNum) ? totalNum : 0;

  const corridaInput = document.getElementById('prova-corrida');
  if (corridaInput) {
    corridaInput.value = String(finalMeters);
    recalculateLive();
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(String(finalMeters)).catch(() => {});
  }

  closeCorridaCalcModal();
  showToast(`Distância de ${finalMeters}m enviada para o campo 3. Corrida (m) e copiada.`);
}

function scrollToNaoAvaliados() {
  const target = document.getElementById('section-nao-avaliados');
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function isDocumentoAtaEncerrada(docData) {
  if (!docData || typeof docData !== 'object') return false;
  if (docData.encerrada === true || docData.locked === true || docData.fechada === true) {
    return true;
  }
  const raw = docData.status ?? docData.situacao ?? docData.estado ?? '';
  const val = String(raw)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();
  return ['ENCERRADA', 'ENCERRADO', 'FECHADA', 'FECHADO', 'CONCLUIDA', 'CONCLUIDO', 'LOCKED', 'CLOSED'].includes(val);
}

function normalizeAtaStatus(rawStatus, docData = null) {
  if (docData && (docData.encerrada === true || docData.locked === true || docData.fechada === true)) {
    return 'ENCERRADA';
  }
  const fonte = rawStatus ?? docData?.status ?? docData?.situacao ?? docData?.estado ?? '';
  const val = String(fonte)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();
  if (['ENCERRADA', 'ENCERRADO', 'FECHADA', 'FECHADO', 'CONCLUIDA', 'CONCLUIDO', 'LOCKED', 'CLOSED'].includes(val)) {
    return 'ENCERRADA';
  }
  return 'ABERTA';
}

/**
 * ============================================================================
 * MODAL DE MILITARES SEM SITUAÇÃO DEFINIDA + PDF + DEFINIR TODOS AUSENTES
 * ============================================================================
 */
let pendingConfirmAllAusentes = false;
let pendingConfirmAllAusentesTimer = null;

function resetConfirmDefinirTodosAusentes() {
  pendingConfirmAllAusentes = false;
  clearTimeout(pendingConfirmAllAusentesTimer);
  const btn = document.getElementById('btn-definir-todos-ausentes');
  if (btn) {
    btn.className = 'btn danger';
    btn.textContent = 'Definir todos como Ausentes';
    btn.disabled = isAtaEncerrada || getMilitaresSemSituacao().length === 0;
  }
}

function openPendentesModal() {
  const modal = document.getElementById('pendentes-modal');
  if (!modal) return;
  const searchInput = document.getElementById('pendentes-search-input');
  if (searchInput) searchInput.value = '';
  resetConfirmDefinirTodosAusentes();
  renderPendentesModalList();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closePendentesModal() {
  resetConfirmDefinirTodosAusentes();
  const modal = document.getElementById('pendentes-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handlePendentesModalBackdropClick(event) {
  if (event.target && event.target.id === 'pendentes-modal') {
    closePendentesModal();
  }
}

function renderPendentesModalList() {
  const pendentes = getMilitaresSemSituacao();
  const totalEfetivo = Array.isArray(efetivoList) ? efetivoList.length : 0;
  const q = normalizeText(document.getElementById('pendentes-search-input')?.value || '');

  const filtrados = pendentes.filter((p) => {
    if (!q) return true;
    return normalizeText(
      `${p.postoGraduacao || ''} ${p.graduacaoRaw || ''} ${p.nome || ''} ${p.nomeGuerra || ''} ${p.matricula || ''}`
    ).includes(q);
  });

  const subEl = document.getElementById('pendentes-modal-subtitle');
  if (subEl) {
    subEl.textContent = `${pendentes.length} de ${totalEfetivo} militar(es) do efetivo ainda sem situação definida nesta Ata.`;
  }

  const btnPdf = document.getElementById('btn-pdf-pendentes');
  if (btnPdf) btnPdf.disabled = pendentes.length === 0;

  const btnAus = document.getElementById('btn-definir-todos-ausentes');
  if (btnAus && !pendingConfirmAllAusentes) {
    btnAus.disabled = isAtaEncerrada || pendentes.length === 0;
  }

  const listEl = document.getElementById('pendentes-modal-list');
  if (!listEl) return;

  if (!filtrados.length) {
    listEl.innerHTML = `<p class="empty">${pendentes.length === 0
      ? 'Todos os militares do efetivo já possuem situação definida nesta Ata.'
      : 'Nenhum militar pendente encontrado com o filtro informado.'}</p>`;
    return;
  }

  listEl.innerHTML = filtrados.map((p, idx) => {
    const posto = escapeHtml(p.postoGraduacao || p.graduacaoRaw || '');
    const nome = escapeHtml(p.nome || '');
    const mat = escapeHtml(p.matricula || '—');
    const sexo = escapeHtml(p.sexo || '-');
    const ord = String(idx + 1).padStart(2, '0');

    return `
      <div class="pend-item">
        <div class="pend-item-left">
          <span class="num mut">${ord}</span>
          <div class="pend-item-info">
            <b>${posto ? posto + ' ' : ''}${nome}</b>
            <small>Mat. ${mat} · ${sexo}</small>
          </div>
        </div>
        <span class="chip amber">Sem situação</span>
      </div>`;
  }).join('');
}

function abrirJanelaRelatorioPdf(tituloDocumento, listaMilitares) {
  const agora = new Date();
  const dataHoraStr = `${agora.toLocaleDateString('pt-BR')} às ${agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
  const om = getElValueSafe('ata-om', '').trim() || String(currentAtaDoc?.om || '').trim() || UNIDADE_PADRAO_ATA;
  const ataLabel = currentAtaDoc?.titulo || currentAtaDoc?.nome || currentAtaDoc?.numero || currentAtaDoc?.periodo ||
    (currentAtaId ? `Ata ${currentAtaId}` : 'Ata Atual');

  const linhasHtml = listaMilitares.map((m, idx) => {
    const posto = escapeHtml(m.postoGraduacao || m.posto || m.graduacaoRaw || '');
    const nome = escapeHtml((m.nome || '').toUpperCase());
    const mat = escapeHtml((m.matricula || m.re || m.mat || '—').trim());
    const sexo = escapeHtml(m.sexo || '—');
    return `
      <tr>
        <td class="c">${String(idx + 1).padStart(2, '0')}</td>
        <td><b>${posto ? posto + ' ' : ''}${nome}</b></td>
        <td class="c">${mat}</td>
        <td class="c">${sexo}</td>
      </tr>`;
  }).join('');

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(tituloDocumento)}</title>
<style>
  @page { size: A4; margin: 14mm 12mm; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #0f172a; font-size: 11px; line-height: 1.4; }
  .top-bar { height: 5px; background: linear-gradient(90deg, #0f172a 0 82%, #10b981 82% 100%); margin-bottom: 12px; }
  .om { font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #047857; margin: 0 0 4px; }
  h1 { font-size: 18px; font-weight: 800; margin: 0 0 6px; color: #0f172a; }
  .meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 8px 10px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; margin-bottom: 14px; font-size: 10.5px; }
  table { width: 100%; border-collapse: collapse; }
  th { background: #0f172a; color: #ffffff; text-transform: uppercase; font-size: 9px; letter-spacing: 0.06em; padding: 7px 8px; text-align: left; }
  td { padding: 6px 8px; border-bottom: 1px solid #cbd5e1; font-size: 10.5px; }
  tr:nth-child(even) td { background: #f8fafc; }
  .c { text-align: center; }
  .foot { margin-top: 14px; font-size: 9.5px; color: #475569; text-align: right; }
</style>
</head>
<body>
  <div class="top-bar"></div>
  <p class="om">${escapeHtml(om)}</p>
  <h1>${escapeHtml(tituloDocumento)}</h1>
  <div class="meta">
    <span><strong>Referência:</strong> ${escapeHtml(ataLabel)}</span>
    <span><strong>Total listado:</strong> ${listaMilitares.length} policial(is)</span>
    <span><strong>Gerado em:</strong> ${escapeHtml(dataHoraStr)}</span>
  </div>
  <table>
    <thead>
      <tr>
        <th class="c" style="width:48px">Ord</th>
        <th>Posto / Grad. e Nome completo</th>
        <th class="c" style="width:120px">Matrícula</th>
        <th class="c" style="width:110px">Sexo</th>
      </tr>
    </thead>
    <tbody>${linhasHtml}</tbody>
  </table>
  <p class="foot">Documento emitido pelo Sistema ATA TAF em ${escapeHtml(dataHoraStr)}.</p>
</body>
</html>`;

  const oldFrame = document.getElementById('pdf-print-iframe');
  if (oldFrame) oldFrame.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'pdf-print-iframe';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.opacity = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const docFrame = iframe.contentWindow.document;
  docFrame.open();
  docFrame.write(html);
  docFrame.close();

  setTimeout(() => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } catch (err) {
      console.warn('Falha ao acionar impressão no iframe:', err);
      showToast('Não foi possível abrir o diálogo de impressão/PDF.', 'error');
    }
    setTimeout(() => {
      if (iframe && iframe.parentNode) iframe.remove();
    }, 2000);
  }, 200);
}

function exportarPdfPendentes() {
  const pendentes = getMilitaresSemSituacao();
  if (!pendentes.length) {
    showToast('Não há policiais sem situação definida para gerar PDF.', 'info');
    return;
  }
  abrirJanelaRelatorioPdf('POLICIAIS SEM SITUAÇÃO DEFINIDA NO TAF', pendentes);
}

function requestDefinirTodosAusentes() {
  if (!guardAtaWrite('definir policiais como ausentes')) return;

  const pendentes = getMilitaresSemSituacao();
  if (!pendentes.length) {
    showToast('Não há policiais sem situação definida nesta Ata.', 'info');
    return;
  }

  const btn = document.getElementById('btn-definir-todos-ausentes');

  // 1º clique: pede confirmação dupla no próprio botão
  if (!pendingConfirmAllAusentes) {
    pendingConfirmAllAusentes = true;
    clearTimeout(pendingConfirmAllAusentesTimer);

    if (btn) {
      btn.className = 'btn dsolid';
      btn.textContent = `Confirmar: definir ${pendentes.length} como Ausentes?`;
    }
    showToast(`Clique novamente em até 5 segundos para confirmar a inclusão de ${pendentes.length} policial(is) como AUSENTES.`, 'error');

    pendingConfirmAllAusentesTimer = setTimeout(() => {
      resetConfirmDefinirTodosAusentes();
    }, 5000);
    return;
  }

  // 2º clique: executa a definição em lote e gera o PDF automaticamente
  resetConfirmDefinirTodosAusentes();
  executarDefinirTodosAusentes(pendentes);
}

async function executarDefinirTodosAusentes(listaPendentes) {
  if (!guardAtaWrite('definir policiais como ausentes')) return;

  const nowIso = new Date().toISOString();
  const novosRegistros = [];

  for (let i = 0; i < listaPendentes.length; i++) {
    const p = listaPendentes[i];
    const matVal = String(p.matricula || '').trim();
    const idadeCalc = calcularIdadeEfetivo(p);

    const novoRec = {
      id: `taf_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
      ataId: currentAtaId || '',
      posto: String(p.postoGraduacao || p.graduacaoRaw || '').trim(),
      nome: String(p.nome || '').trim(),
      re: matVal,
      mat: matVal,
      situacaoTaf: 'AUSENTE',
      parecerTipo: 'AUSENTE',
      parecerDetalhe: '',
      parecerTexto: 'AUSENTE',
      idade: idadeCalc,
      sexo: p.sexo === 'Feminino' ? 'Feminino' : 'Masculino',
      faixaEtaria: '',
      modalidadeBraco: '',
      bracoValor: null,
      abdominal: null,
      corrida: null,
      obs: '',
      somaNotas: 0,
      mediaFinal: 0,
      isApto: false,
      statusLabel: 'AUSENTE',
      pontuacoes: { braco: 0, abdominal: 0, corrida: 0 },
      createdAt: nowIso,
      updatedAt: nowIso
    };

    records.push(novoRec);
    novosRegistros.push(novoRec);
  }

  sortRecordsBySeniority();
  saveRecords();
  renderAll();
  closePendentesModal();

  // Sincroniza em lote no Firestore se estiver conectado
  if (firebaseConnected && dbFirestore && !isAtaEncerrada && novosRegistros.length > 0) {
    try {
      const batch = dbFirestore.batch();
      for (const rec of novosRegistros) {
        batch.set(dbFirestore.collection(ATA_COLLECTION_NAME).doc(rec.id), {
          ...rec,
          ataId: currentAtaId || rec.ataId || ''
        });
      }
      await batch.commit();
    } catch (err) {
      console.warn('Erro ao sincronizar lote de ausentes no Firestore:', err);
    }
  }

  showToast(`${novosRegistros.length} policial(is) definidos como AUSENTES na Ata!`);

  // Gera automaticamente o PDF com data e hora atual
  abrirJanelaRelatorioPdf('POLICIAIS DEFINIDOS COMO AUSENTES NO TAF', listaPendentes);
}
