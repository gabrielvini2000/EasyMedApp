import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterBox } from './register-box';

describe('RegisterBox', () => {
  let component: RegisterBox;
  let fixture: ComponentFixture<RegisterBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
