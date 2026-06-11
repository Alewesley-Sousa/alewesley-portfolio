// js/components/chartTendencia.js
export default (initialLabels = [], initialValues = []) => ({
  labels: initialLabels,
  values: initialValues,
  chartInstance: null,

  init() {
    // Aguarda o DOM
    this.$nextTick(() => {
      setTimeout(() => {
        this.montarGrafico();
      }, 150);
    });

    // Observa mudanças nas propriedades reativas
    this.$watch('labels', (novo) => {
      if (this.chartInstance && novo) {
        this.chartInstance.data.labels = novo;
        this.chartInstance.data.datasets[0].data = this.values;
        this.chartInstance.update();
        this.chartInstance.resize();
      }
    });

    this.$watch('values', (novo) => {
      if (this.chartInstance && novo) {
        this.chartInstance.data.datasets[0].data = novo;
        this.chartInstance.update();
        this.chartInstance.resize();
      }
    });
  },

  montarGrafico() {
    const canvas = this.$refs.canvasTendencia;
    if (!canvas) return;

    canvas.style.height = '100%';
    canvas.style.width = '100%';

    const ctx = canvas.getContext('2d');

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [{
          label: 'Atrasos por dia',
          data: this.values,
          borderColor: '#F59E0B',
          backgroundColor: 'rgba(245,158,11,0.1)',
          tension: 0.3,
          fill: true,
          pointBackgroundColor: '#F59E0B',
          pointBorderColor: '#1E293B',
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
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
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }
});