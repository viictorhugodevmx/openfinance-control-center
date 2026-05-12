import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiskCenterPageComponent } from './risk-center-page.component';

describe('RiskCenterPageComponent', () => {
  let component: RiskCenterPageComponent;
  let fixture: ComponentFixture<RiskCenterPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiskCenterPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RiskCenterPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
