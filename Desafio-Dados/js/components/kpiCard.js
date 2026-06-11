// js/components/kpiCard.js
export default (params = {}) => ({
  valorFinal: params.valor || 0,
  rotulo: params.rotulo || '',
  corFundo: params.corFundo || 'bg-white',
  corTexto: params.corTexto || 'text-gray-900',
  icone: params.icone || '',
  valorExibido: 0,

  init() {
    // Anima do 0 até o valorFinal em 600ms
    const duracao = 600;
    const passo = Math.ceil(this.valorFinal / (duracao / 16)); // ~60fps
    const intervalo = setInterval(() => {
      if (this.valorExibido + passo >= this.valorFinal) {
        this.valorExibido = this.valorFinal;
        clearInterval(intervalo);
      } else {
        this.valorExibido += passo;
      }
    }, 16);
  }
});