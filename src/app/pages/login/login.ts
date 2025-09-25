import { Component } from '@angular/core';
import { LoginBox } from '../../components/login-components/loginBox/loginBox';
  
@Component({
  selector: 'app-login',
  standalone: true, 
  imports: [LoginBox],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

}
