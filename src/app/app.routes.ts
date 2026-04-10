import { Routes } from '@angular/router';

/**
 * Rotas do app. `loadComponent` carrega cada página sob demanda (lazy loading).
 * A rota `lista-cadastros` exibe os registros mantidos pelo `CadastroService`.
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'menu',
    loadComponent: () => import('./menu/menu.page').then((m) => m.MenuPage),
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./cadastro/cadastro.page').then((m) => m.CadastroPage),
  },
  {
    path: 'lista-cadastros',
    loadComponent: () =>
      import('./lista-cadastros/lista-cadastros.page').then((m) => m.ListaCadastrosPage), // URL: /lista-cadastros
  },
  {
    path: 'pagar',
    loadComponent: () => import('./pagar/pagar.page').then((m) => m.PagarPage),
  },
  {
    path: 'receber',
    loadComponent: () => import('./receber/receber.page').then((m) => m.ReceberPage),
  },
];
