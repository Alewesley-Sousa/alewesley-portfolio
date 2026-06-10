// js/components/chartRegioes.js
export default (dados = []) => ({
  chartInstance: null,
  labels: [],
  dataValues: [],

  init() {
    this.atualizarDados(dados);
    this.montarGrafico();
    this.$watch('$data.dados', (novo) => {
      this.atualizarDados(novo);
      this.atualizarGrafico();
    });
  },

  atualizarDados(arr) {
    const grupos = {};
    arr.forEach(item => {
      grupos[item.regiao] = (grupos[item.regiao] || 0) + 1;
    });
    this.labels = Object.keys(grupos);
    this.dataValues = Object.values(grupos);
  },

  montarGrafico() {
    const ctx = this.$refs.canvasRegioes.getContext('2d');
    this.chartInstance = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: this.labels,
        datasets: [{
          data: this.dataValues,
          backgroundColor: [
            '#fbbf24', '#60a5fa', '#f87171', '#34d399', '#a78bfa'
          ],
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  },

  atualizarGrafico() {
    if (this.chartInstance) {
      this.chartInstance.data.labels = this.labels;
      this.chartInstance.data.datasets[0].data = this.dataValues;
      this.chartInstance.update();
    }
  }
});