import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecoverRequestBox } from './recover-request-box';

describe('RecoverRequestBox', () => {
  let component: RecoverRequestBox;
  let fixture: ComponentFixture<RecoverRequestBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecoverRequestBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecoverRequestBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
