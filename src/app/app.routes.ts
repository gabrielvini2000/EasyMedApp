import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { SolicitacaoRecuperacaoSenha } from './pages/solicitacao-recuperacao-senha/solicitacao-recuperacao-senha'
import { RecuperacaoSenha } from './pages/recuperacao-senha/recuperacao-senha'
import { Register } from './pages/register/register'
import { Dashboard } from './pages/dashboard/dashboard';
import { authGuard } from './guards/auth.guard';
import { DashboardHome } from './pages/dashboard/pages/dashboard-home/dashboard-home';

export const routes: Routes = [

  {
    path: '',
    component: Home,
    title: 'FullMed',
  },

  {
    path: 'login',
    component: Login,
    title: 'Fullmed - Login',
  },

  {
    path: 'password-recover-request',
    component: SolicitacaoRecuperacaoSenha,
    title: 'Fullmed - Recuperação De Senha',
  },

   {
    path: 'password-recover',
    component: RecuperacaoSenha,
    title: 'Fullmed - Recuperação De Senha',
  },

  {
  path: 'register',
  component: Register,
  title: 'Fullmed - Cadastro',
  },

  {
  path: 'dashboard',
  component: Dashboard, canActivate: [authGuard],
  title: 'Fullmed - Inicio',
  },

  { path: '**', redirectTo: '' },





  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    title: 'Fullmed - Dashboard',
    children: [
      { path: '', component: DashboardHome, title: 'Fullmed - Dashboard' },
      { path: 'pacientes', component: DashboardHome, title: 'Fullmed - Pacientes' },
      { path: 'consultas', component: DashboardHome, title: 'Fullmed - Consultas' },
      { path: 'financeiro', redirectTo: 'financeiro/receitas', pathMatch: 'full' },
      { path: 'financeiro/receitas', component: DashboardHome, title: 'Fullmed - Receitas' },
      { path: 'financeiro/despesas', component: DashboardHome, title: 'Fullmed - Despesas' },
      { path: 'financeiro/relatorios', component: DashboardHome, title: 'Fullmed - Relatórios' },
      { path: 'medicos', component: DashboardHome, title: 'Fullmed - Médicos' },
      { path: 'configuracoes', component: DashboardHome, title: 'Fullmed - Configurações' }
    ]
  }



];