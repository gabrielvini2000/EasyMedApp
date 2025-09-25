import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitacaoRecuperacaoSenha } from './solicitacao-recuperacao-senha';

describe('SolicitacaoRecuperacaoSenha', () => {
  let component: SolicitacaoRecuperacaoSenha;
  let fixture: ComponentFixture<SolicitacaoRecuperacaoSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitacaoRecuperacaoSenha]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitacaoRecuperacaoSenha);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
