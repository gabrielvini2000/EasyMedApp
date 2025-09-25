import { RenderMode, type ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Landing page como SSR
  { path: '', renderMode: RenderMode.Prerender },
  
  // Login como SPA
  { path: 'login', renderMode: RenderMode.Client },

   { path: 'password-recover-request', renderMode: RenderMode.Client },

    { path: 'password-recover', renderMode: RenderMode.Client },

     { path: 'register', renderMode: RenderMode.Client },
  
// dashboard como SPA
  // { path: 'dashboard', renderMode: RenderMode.Client },

  // Qualquer outra rota como SPA
  { path: '**', renderMode: RenderMode.Client }
];