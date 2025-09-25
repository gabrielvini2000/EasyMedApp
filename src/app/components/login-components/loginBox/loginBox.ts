import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, LoginRequest } from '../../../services/auth.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-loginBox',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './loginBox.html',
  styleUrl: './loginBox.scss',
  animations: [
    trigger('fadeInDelayed', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('500ms 160ms ease-out',
                style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class LoginBox implements OnInit {
  loading = signal(false);
  error = signal('');
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      lembrar: [false]
    });
  }

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
    this.loadSavedCredentials();
  }

  private loadSavedCredentials(): void {
    const savedEmail = localStorage.getItem('saved_email');
    if (savedEmail) {
      this.loginForm.patchValue({
        email: savedEmail,
        lembrar: true
      });
    }
  }

  onSubmit(): void {  // Remover async, usar subscribe
    if (this.loginForm.valid) {
      this.loading.set(true);
      this.error.set('');
      
      const formValue = this.loginForm.getRawValue();
      
      const credentials: LoginRequest = {
        email: formValue.email ?? '',
        senha: formValue.senha ?? ''
      };
      
      const lembrar = formValue.lembrar ?? false;
      
      // Usar subscribe em vez de toPromise()
      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Login bem-sucedido:', response);
          

                  console.log('Login bem-sucedido:', response);
                  
                  // Verificar se token foi salvo
                  const token = localStorage.getItem('access_token');
                  console.log('Token no localStorage:', token);
                  
                  // Verificar se AuthService reconhece usuário como logado
                  console.log('AuthService.isLoggedIn():', this.authService.isLoggedIn());
                  
                  this.loading.set(false);
                  
                  // Tentar redirecionar
                  this.router.navigate(['/dashboard']).then(
                    (success) => {
                      console.log('Redirecionamento sucesso:', success);
                    },
                    (error) => {
                      console.error('Erro no redirecionamento:', error);
                    }
                  );



          
          if (lembrar) {
            localStorage.setItem('saved_email', credentials.email);
          } else {
            localStorage.removeItem('saved_email');
          }
          
          this.loading.set(false);
          // Redirecionar para dashboard
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error('Erro no login:', err);
          this.loading.set(false);
          
          if (err.status === 401) {
            this.error.set('Email ou senha incorretos');
          } else {
            this.error.set('Erro ao realizar login. Tente novamente.');
          }
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  get f() {
    return this.loginForm.controls;
  }
}