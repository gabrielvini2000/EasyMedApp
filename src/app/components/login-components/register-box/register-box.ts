import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { trigger, transition, style, animate } from '@angular/animations';

// Definir interfaces localmente para evitar problemas
interface RegisterRequest {
  email: string;
  senha: string;
  nome: string;
}

interface User {
  id: number;
  email: string;
  nome: string;
  esta_ativo: boolean;
  criado_em: string;
}

@Component({
  selector: 'app-register-box',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    RouterLink
  ],
  templateUrl: './register-box.html',
  styleUrl: './register-box.scss',
  animations: [
    trigger('fadeInDelayed', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('500ms 160ms ease-out', // 500ms de duração, 200ms de delay
                style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class RegisterBox implements OnInit {
  loading = signal(false);
  error = signal('');
  success = signal(false);
  registerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  private passwordMatchValidator(form: FormGroup) {
    const senha = form.get('senha')?.value;
    const confirmarSenha = form.get('confirmarSenha')?.value;
    
    if (senha !== confirmarSenha) {
      form.get('confirmarSenha')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      form.get('confirmarSenha')?.setErrors(null);
    }
    
    return null;
  }

  async onSubmit(): Promise<void> {
    if (this.registerForm.valid) {
      this.loading.set(true);
      this.error.set('');
      this.success.set(false);
      
      const formValue = this.registerForm.getRawValue();
      
      // Criar objeto com tipos garantidos
      const userData: RegisterRequest = {
        nome: formValue.nome || '',
        email: formValue.email || '',
        senha: formValue.senha || ''
      };
      
      try {
        // Converter Observable para Promise com tipagem correta
        const response = await new Promise<User>((resolve, reject) => {
          const subscription = this.authService.register(userData).subscribe({
            next: (res: User) => {
              subscription.unsubscribe();
              resolve(res);
            },
            error: (err) => {
              subscription.unsubscribe();
              reject(err);
            }
          });
        });
        
        this.success.set(true);
        console.log('Registro bem-sucedido:', response);
        
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      } catch (err: any) {
        console.error('Erro no registro:', err);
        if (err.status === 400) {
          this.error.set('Email já cadastrado');
        } else {
          this.error.set('Erro ao realizar registro. Tente novamente.');
        }
      } finally {
        this.loading.set(false);
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      control?.markAsTouched();
    });
  }

  get f() {
    return this.registerForm.controls;
  }
}