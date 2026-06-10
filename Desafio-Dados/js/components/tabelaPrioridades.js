// js/components/tabelaPrioridades.js
export default (entregasAtrasadas = []) => ({
  lista: [],

  init() {
    this.atualizarLista(entregasAtrasadas);
    this.$watch('$data.entregasAtrasadas', (novo) => {
      this.atualizarLista(novo);
    });
  },

  atualizarLista(arr) {
    // Ordena por diasAtraso decrescente e pega as 10 primeiras
    this.lista = [...arr]
      .sort((a, b) => b.diasAtraso - a.diasAtraso)
      .slice(0, 10);
  },

  classeAlerta(dias) {
    if (dias >= 5) return 'bg-red-200 text-red-900';
    if (dias >= 3) return 'bg-yellow-200 text-yellow-900';
    return 'bg-orange-100 text-orange-900';
  }
});