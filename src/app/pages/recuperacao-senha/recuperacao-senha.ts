import { Component } from '@angular/core';
import {RecoverBox} from '../../components/login-components/recover-box/recover-box'


@Component({
  selector: 'app-recuperacao-senha',
  standalone: true, 
  imports: [RecoverBox],
  templateUrl: './recuperacao-senha.html',
  styleUrl: './recuperacao-senha.scss'
})
export class RecuperacaoSenha {

}
