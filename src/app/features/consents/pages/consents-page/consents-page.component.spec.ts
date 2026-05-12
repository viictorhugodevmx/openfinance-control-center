import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsentsPageComponent } from './consents-page.component';

describe('ConsentsPageComponent', () => {
  let component: ConsentsPageComponent;
  let fixture: ComponentFixture<ConsentsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsentsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsentsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
