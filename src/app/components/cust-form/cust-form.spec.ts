import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustForm } from './cust-form';

describe('CustForm', () => {
  let component: CustForm;
  let fixture: ComponentFixture<CustForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
