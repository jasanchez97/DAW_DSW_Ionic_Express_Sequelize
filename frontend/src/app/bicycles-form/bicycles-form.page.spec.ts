import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BicyclesFormPage } from './bicycles-form.page';

describe('BicyclesFormPage', () => {
  let component: BicyclesFormPage;
  let fixture: ComponentFixture<BicyclesFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BicyclesFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
