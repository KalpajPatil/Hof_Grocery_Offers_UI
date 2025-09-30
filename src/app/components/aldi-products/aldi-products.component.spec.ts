import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AldiProductsComponent } from './aldi-products.component';

describe('AldiProductsComponent', () => {
  let component: AldiProductsComponent;
  let fixture: ComponentFixture<AldiProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AldiProductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AldiProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
