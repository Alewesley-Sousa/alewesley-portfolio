// js/pages/dashboard.js
import { entregas } from '../../data.js';

export default () => ({
  // Dados brutos (já processados com atraso)
  entregasProcessadas: [],

  filtroRegiao: '',
  filtroTransportadora: '',

  // Estado do modal
  modalAberto: false,
  modalTitulo: '',
  modalDescricao: '',

  init() {
    // Processar dados uma vez: calcular status e diasAtraso
    this.entregasProcessadas = entregas.map(e => {
      const prev = new Date(e.dataPrevista + 'T00:00:00');
      const entr = new Date(e.dataEntrega + 'T00:00:00');
      const diff = entr - prev;
      const diasAtraso = diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
      const status = diff > 0 ? 'Atrasada' : 'No prazo';
      return {
        ...e,
        status,
        diasAtraso,
      };
    });
  },

  // Métodos do modal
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

  // Lista filtrada reativa
  get entregasFiltradas() {
    return this.entregasProcessadas.filter(e => {
      return (!this.filtroRegiao || e.regiao === this.filtroRegiao) &&
             (!this.filtroTransportadora || e.transportadora === this.filtroTransportadora);
    });
  },

  // KPIs
  get totalEntregas() {
    return this.entregasFiltradas.length;
  },
  get atrasadas() {
    return this.entregasFiltradas.filter(e => e.status === 'Atrasada').length;
  },
  get taxaAtraso() {
    return this.totalEntregas > 0 ? ((this.atrasadas / this.totalEntregas) * 100).toFixed(1) : 0;
  },
  get mediaDiasAtraso() {
    const atrasos = this.entregasFiltradas.filter(e => e.status === 'Atrasada');
    if (atrasos.length === 0) return 0;
    const soma = atrasos.reduce((s, e) => s + e.diasAtraso, 0);
    return (soma / atrasos.length).toFixed(1);
  },

  // Lista de atrasadas para a tabela de prioridades
  get atrasadasLista() {
    return this.entregasFiltradas.filter(e => e.status === 'Atrasada');
  },

  // Dados para gráficos (apenas atrasadas)
  get dadosAtrasadasTransportadora() {
    return this.entregasFiltradas.filter(e => e.status === 'Atrasada');
  },
  get dadosAtrasadasRegiao() {
    return this.entregasFiltradas.filter(e => e.status === 'Atrasada');
  },

  // Listas únicas para os dropdowns
  get regioes() {
    return [...new Set(entregas.map(e => e.regiao))].sort();
  },
  get transportadoras() {
    return [...new Set(entregas.map(e => e.transportadora))].sort();
  },
});