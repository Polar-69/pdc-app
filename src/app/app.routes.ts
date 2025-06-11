import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'singup',
    loadComponent: () => import('./page/singup/singup.page').then( m => m.SingupPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./page/login/login.page').then( m => m.LoginPage)
  },  {
    path: 'cardapio',
    loadComponent: () => import('./page/cardapio/cardapio.page').then( m => m.CardapioPage)
  },
  {
    path: 'carrinho',
    loadComponent: () => import('./page/carrinho/carrinho.page').then( m => m.CarrinhoPage)
  },


];
