export default (params = {}) => ({
  valor: params.valor || 0,
  rotulo: params.rotulo || '',
  corFundo: params.corFundo || 'bg-white',
  // ... pouco mais que isso
});