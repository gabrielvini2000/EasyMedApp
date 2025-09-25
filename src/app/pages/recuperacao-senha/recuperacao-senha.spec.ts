import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecuperacaoSenha } from './recuperacao-senha';

describe('RecuperacaoSenha', () => {
  let component: RecuperacaoSenha;
  let fixture: ComponentFixture<RecuperacaoSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecuperacaoSenha]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecuperacaoSenha);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
