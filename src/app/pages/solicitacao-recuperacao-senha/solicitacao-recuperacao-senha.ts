import { Component } from '@angular/core';
import { RecoverRequestBox } from '../../components/login-components/recover-request-box/recover-request-box'


@Component({
  selector: 'app-solicitacao-recuperacao-senha',
  standalone: true, 
  imports: [RecoverRequestBox],
  templateUrl: './solicitacao-recuperacao-senha.html',
  styleUrl: './solicitacao-recuperacao-senha.scss'
})
export class SolicitacaoRecuperacaoSenha {

}
