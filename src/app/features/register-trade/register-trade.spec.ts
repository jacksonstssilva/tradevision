import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterTrade } from './register-trade';

describe('RegisterTrade', () => {
  let component: RegisterTrade;
  let fixture: ComponentFixture<RegisterTrade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterTrade],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterTrade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
