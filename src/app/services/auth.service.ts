import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs'; // Adicionar tap
import { Router } from '@angular/router';

// Definir interfaces
export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegisterRequest {
  email: string;
  senha: string;
  nome: string;
}

export interface AuthResponse {
  token_acesso: string;
  tipo_token: string;
}

export interface User {
  id: number;
  email: string;
  nome: string;
  esta_ativo: boolean;
  criado_em: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/autenticacao';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          // SALVAR O TOKEN NO localStorage - Esta era a parte faltando!
          localStorage.setItem('access_token', response.token_acesso);
          console.log('Token salvo no localStorage:', response.token_acesso);
        })
      );
  }

  register(userData: RegisterRequest): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/registrar`, userData);
  }

  logout(): void {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }
}