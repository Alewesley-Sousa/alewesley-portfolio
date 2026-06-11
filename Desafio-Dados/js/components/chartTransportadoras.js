// js/components/chartTransportadoras.js
export default (dados = []) => ({
  chartInstance: null,
  labels: [],
  dataValues: [],

  init() {
    this.atualizarDados(dados);
    // Aguarda o DOM estar pronto
    this.$nextTick(() => {
      this.montarGrafico();
    });

    // Observa mudanças no parâmetro 'dados' vindo do pai
    this.$watch('$data.dados', (novo) => {
      this.atualizarDados(novo);
      if (this.chartInstance) {
        this.chartInstance.data.labels = this.labels;
        this.chartInstance.data.datasets[0].data = this.dataValues;
        this.chartInstance.update();
      }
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
    const canvas = this.$refs.canvasTransportadoras;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Destroi instância anterior se existir (para evitar conflitos)
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    this.chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.labels,
        datasets: [{
          label: 'Entregas Atrasadas',
          data: this.dataValues,
          backgroundColor: '#3B82F6',
          borderColor: '#1D4ED8',
          borderWidth: 1,
          borderRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // permite altura fixa
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#94A3B8' },
            grid: { color: 'rgba(148,163,184,0.2)' }
          },
          x: {
            ticks: { color: '#94A3B8' },
            grid: { display: false }
          }
        }
      }
    });
  }
});