import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecoverBox } from './recover-box';

describe('RecoverBox', () => {
  let component: RecoverBox;
  let fixture: ComponentFixture<RecoverBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecoverBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecoverBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
