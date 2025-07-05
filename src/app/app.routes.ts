import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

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
  },
  {
    path: 'cardapio',
    loadComponent: () => import('./page/cardapio/cardapio.page').then( m => m.CardapioPage)
  },
  {
    path: 'carrinho',
    loadComponent: () => import('./page/carrinho/carrinho.page').then( m => m.CarrinhoPage), canActivate: [authGuard]

  },
  {
    path: 'endereco',
    loadComponent: () => import('./page/endereco/endereco.page').then( m => m.EnderecoPage)
  },
  {
    path: 'forma-pag',
    loadComponent: () => import('./page/forma-pag/forma-pag.page').then( m => m.FormaPagPage)
  },
  {
    path: 'resumo-comp',
    loadComponent: () => import('./page/resumo-comp/resumo-comp.page').then( m => m.ResumoCompPage)
  },
  {
    path: 'empresa-cadastro',
    loadComponent: () => import('./page/empresa-cadastro/empresa-cadastro.page').then( m => m.EmpresaCadastroPage)
  },
  {
    path: 'painel-funcionario',
    loadComponent: () => import('./page/painel-funcionario/painel-funcionario.page').then( m => m.PainelFuncionarioPage)
  },
  {
    path: 'login-funcionario',
    loadComponent: () => import('./page/login-funcionario/login-funcionario.page').then( m => m.LoginFuncionarioPage)
  },
  {
    path: 'esqueceu-senha',
    loadComponent: () => import('./page/esqueceu-senha/esqueceu-senha.page').then( m => m.EsqueceuSenhaPage)
  },  {
    path: 'estoque',
    loadComponent: () => import('./page/estoque/estoque.page').then( m => m.EstoquePage)
  },



];
