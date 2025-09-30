import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KauflandProductsComponent } from './kaufland-products.component';

describe('KauflandProductsComponent', () => {
  let component: KauflandProductsComponent;
  let fixture: ComponentFixture<KauflandProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KauflandProductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KauflandProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
