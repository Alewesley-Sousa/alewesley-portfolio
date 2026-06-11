// js/components/chartRegioes.js
export default (dados = []) => ({
  chartInstance: null,
  labels: [],
  dataValues: [],

  init() {
    this.atualizarDados(dados);
    this.$nextTick(() => {
      this.montarGrafico();
    });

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
      grupos[item.regiao] = (grupos[item.regiao] || 0) + 1;
    });
    this.labels = Object.keys(grupos);
    this.dataValues = Object.values(grupos);
  },

  montarGrafico() {
    const canvas = this.$refs.canvasRegioes;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    this.chartInstance = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: this.labels,
        datasets: [{
          data: this.dataValues,
          backgroundColor: [
            '#3B82F6', '#F59E0B', '#EF4444', '#10B981', '#8B5CF6'
          ],
          borderColor: '#1E293B',
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#94A3B8' }
          }
        }
      }
    });
  }
});