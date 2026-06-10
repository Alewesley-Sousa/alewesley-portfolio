// js/main.js
// Importa Alpine e Chart como módulos ESM (sem autoinicialização)
import Alpine from 'https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/module.esm.js';

// Importa os componentes e a página do dashboard
import kpiCard from './components/kpiCard.js';
import chartTransportadoras from './components/chartTransportadoras.js';
import chartRegioes from './components/chartRegioes.js';
import tabelaPrioridades from './components/tabelaPrioridades.js';
import dashboard from './pages/dashboard.js';

// Registra todos os componentes no Alpine
Alpine.data('kpiCard', kpiCard);
Alpine.data('chartTransportadoras', chartTransportadoras);
Alpine.data('chartRegioes', chartRegioes);
Alpine.data('tabelaPrioridades', tabelaPrioridades);
Alpine.data('dashboard', dashboard);

// Inicia o Alpine manualmente DEPOIS de todos os registros
Alpine.start();