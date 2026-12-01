import { Routes } from '@angular/router';
import { Layout } from './core/layout/layout';

export const routes: Routes = [
    {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard),
      },
      {
        path: 'cadastrar',
        loadComponent: () =>
          import('./features/register-trade/register-trade')
            .then(m => m.RegisterTrade),
      },
      {
        path: 'operacoes',
        loadComponent: () =>
          import('./features/operations/operations')
            .then(m => m.Operations),
      },
      {
        path: 'relatorios',
        loadComponent: () =>
          import('./features/reports/reports')
            .then(m => m.Reports),
      },
      {
        path: 'ativo/:tipo', // dolar, indice, etc
        loadComponent: () =>
          import('./features/assets/assets')
            .then(m => m.Assets),
      },
    ],
  },
];
