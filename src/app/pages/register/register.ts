import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterBox } from '../../components/login-components/register-box/register-box';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RegisterBox], 
  templateUrl: './register.html',
  styleUrls: ['./register.scss'], 
})
export class Register {}
