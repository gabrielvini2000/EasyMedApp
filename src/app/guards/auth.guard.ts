import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  console.log('AuthGuard executado');
  console.log('Usuário logado:', authService.isLoggedIn());
  
  if (authService.isLoggedIn()) {
    console.log('Permitindo acesso ao dashboard');
    return true;
  } else {
    console.log('Redirecionando para login');
    return router.parseUrl('/login');
  }
};