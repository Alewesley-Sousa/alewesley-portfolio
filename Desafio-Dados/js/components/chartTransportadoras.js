// js/components/chartTransportadoras.js
export default (dados = []) => ({
  chartInstance: null,
  labels: [],
  dataValues: [],

  init() {
    // Prepara dados iniciais
    this.atualizarDados(dados);
    this.montarGrafico();

    // Observa mudanças no parâmetro 'dados' vindo do pai
    // No Alpine, para reatividade, podemos usar $watch no objeto inteiro.
    this.$watch('$data.dados', (novo) => {
      this.atualizarDados(novo);
      this.atualizarGrafico();
    });
  },

  atualizarDados(arr) {
    const grupos = {};
    arr.forEach(item => {
      grupos[item.transportadora] = (grupos[item.transportadora] || 0) + 1;
    });
    this.labels = Object.keys(grupos);
    this.dataValues = Object.values(grupos);
  },

  montarGrafico() {
    const ctx = this.$refs.canvasTransportadoras.getContext('2d');
    this.chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.labels,
        datasets: [{
          label: 'Entregas Atrasadas',
          data: this.dataValues,
          backgroundColor: '#f87171',
          borderColor: '#b91c1c',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 }
          }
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