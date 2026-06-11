import { entregas } from '../../data.js';

export default () => ({
  entregasProcessadas: [],

  filtroRegiao: '',
  filtroTransportadora: '',

  // Estado do modal
  modalAberto: false,
  modalTitulo: '',
  modalDescricao: '',

  loaded: false, // controla animações de entrada

  init() {
    // Processar dados uma vez: calcular status e diasAtraso
    this.entregasProcessadas = entregas.map(e => {
      const prev = new Date(e.dataPrevista + 'T00:00:00');
      const entr = new Date(e.dataEntrega + 'T00:00:00');
      const diff = entr - prev;
      const diasAtraso = diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
      const status = diff > 0 ? 'Atrasada' : 'No prazo';
      return { ...e, status, diasAtraso };
    });

    // Dispara animações após processar
    this.$nextTick(() => {
      this.loaded = true;
    });
  },

  abrirModal(titulo, descricao) {
    this.modalTitulo = titulo;
    this.modalDescricao = descricao;
    this.modalAberto = true;
  },
  fecharModal() {
    this.modalAberto = false;
    this.modalTitulo = '';
    this.modalDescricao = '';
  },

  get entregasFiltradas() {
    return this.entregasProcessadas.filter(e => {
      return (!this.filtroRegiao || e.regiao === this.filtroRegiao) &&
             (!this.filtroTransportadora || e.transportadora === this.filtroTransportadora);
    });
  },

  // KPIs
  get totalEntregas() { return this.entregasFiltradas.length; },
  get atrasadas() { return this.entregasFiltradas.filter(e => e.status === 'Atrasada').length; },
  get taxaAtraso() {
    return this.totalEntregas > 0 ? ((this.atrasadas / this.totalEntregas) * 100).toFixed(1) : 0;
  },
  get mediaDiasAtraso() {
    const atrasos = this.entregasFiltradas.filter(e => e.status === 'Atrasada');
    if (atrasos.length === 0) return 0;
    const soma = atrasos.reduce((s, e) => s + e.diasAtraso, 0);
    return (soma / atrasos.length).toFixed(1);
  },

  get atrasadasLista() {
    return this.entregasFiltradas.filter(e => e.status === 'Atrasada');
  },
  get dadosAtrasadasTransportadora() { return this.atrasadasLista; },
  get dadosAtrasadasRegiao() { return this.atrasadasLista; },

  // Tendência temporal
  get tendenciaAtrasos() {
    const mapa = {};
    this.entregasFiltradas
      .filter(e => e.status === 'Atrasada')
      .forEach(e => {
        const data = e.dataEntrega;
        mapa[data] = (mapa[data] || 0) + 1;
      });
    const datasOrdenadas = Object.keys(mapa).sort();
    return {
      labels: datasOrdenadas,
      values: datasOrdenadas.map(d => mapa[d])
    };
  },

  // Resumo executivo
  get resumoExecutivo() {
    const atrasadas = this.entregasFiltradas.filter(e => e.status === 'Atrasada');
    if (atrasadas.length === 0) return '✅ Nenhum atraso registrado nos filtros atuais.';
    const porTransportadora = {};
    atrasadas.forEach(e => { porTransportadora[e.transportadora] = (porTransportadora[e.transportadora] || 0) + 1; });
    const piorTransportadora = Object.keys(porTransportadora).sort((a,b) => porTransportadora[b] - porTransportadora[a])[0];
    const qtdPior = porTransportadora[piorTransportadora];
    const porRegiao = {};
    atrasadas.forEach(e => { porRegiao[e.regiao] = (porRegiao[e.regiao] || 0) + 1; });
    const piorRegiao = Object.keys(porRegiao).sort((a,b) => porRegiao[b] - porRegiao[a])[0];
    return `🚨 ${piorTransportadora} lidera os atrasos (${qtdPior} ocorrências), com a região ${piorRegiao} como a mais crítica.`;
  },

  // Exportar CSV
  exportarCSV() {
    const cabecalho = ['ID','Transportadora','Região','Data Prevista','Data Entrega','Dias Atraso'];
    const linhas = this.atrasadasLista.map(e => [e.id, e.transportadora, e.regiao, e.dataPrevista, e.dataEntrega, e.diasAtraso]);
    let csv = cabecalho.join(',') + '\n';
    linhas.forEach(l => csv += l.join(',') + '\n');
    const blob = new Blob([csv], {type: 'text/csv'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'entregas_criticas.csv';
    a.click();
    URL.revokeObjectURL(url);
  },

  get regioes() { return [...new Set(entregas.map(e => e.regiao))].sort(); },
  get transportadoras() { return [...new Set(entregas.map(e => e.transportadora))].sort(); },
});