import Alpine from 'https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/module.esm.js';

import kpiCard from './components/kpiCard.js';
import chartTransportadoras from './components/chartTransportadoras.js';
import chartRegioes from './components/chartRegioes.js';
import tabelaPrioridades from './components/tabelaPrioridades.js';
import chartTendencia from './components/chartTendencia.js';
import dashboard from './pages/dashboard.js';

Alpine.data('kpiCard', kpiCard);
Alpine.data('chartTransportadoras', chartTransportadoras);
Alpine.data('chartRegioes', chartRegioes);
Alpine.data('tabelaPrioridades', tabelaPrioridades);
Alpine.data('chartTendencia', chartTendencia);
Alpine.data('dashboard', dashboard);

Alpine.start();