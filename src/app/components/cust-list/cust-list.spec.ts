import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustList } from './cust-list';

describe('CustList', () => {
  let component: CustList;
  let fixture: ComponentFixture<CustList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
