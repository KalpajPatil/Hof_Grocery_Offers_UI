import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AldiProduct } from '../../models/aldi-product.model';

@Component({
  selector: 'app-aldi-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aldi-products.component.html',
  styleUrls: ['./aldi-products.component.css']
})
export class AldiProductsComponent implements OnInit {
  products: AldiProduct[] = [];
  filteredProducts: AldiProduct[] = [];
  loading: boolean = true;
  error: string = '';
  
  // Sorting
  sortOrder: string = 'none';
  
  // Filtering
  minPrice: number = 0;
  maxPrice: number = 100;
  currentMinPrice: number = 0;
  currentMaxPrice: number = 100;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAldiProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = [...data];
        this.calculatePriceRange();
        this.loading = false;
      },
      error: (err) => {
        this.error = err;
        this.loading = false;
        console.error('Error loading Aldi products:', err);
      }
    });
  }

  calculatePriceRange(): void {
    if (this.products.length > 0) {
      const prices = this.products.map(p => p.price);
      this.minPrice = Math.floor(Math.min(...prices));
      this.maxPrice = Math.ceil(Math.max(...prices));
      this.currentMinPrice = this.minPrice;
      this.currentMaxPrice = this.maxPrice;
    }
  }

  onSortChange(): void {
    this.applyFiltersAndSort();
  }

  onPriceFilterChange(): void {
    this.applyFiltersAndSort();
  }

  applyFiltersAndSort(): void {
    // Apply price filter
    this.filteredProducts = this.products.filter(
      product => product.price >= this.currentMinPrice && product.price <= this.currentMaxPrice
    );

    // Apply sorting
    if (this.sortOrder === 'asc') {
      this.filteredProducts.sort((a, b) => a.price - b.price);
    } else if (this.sortOrder === 'desc') {
      this.filteredProducts.sort((a, b) => b.price - a.price);
    }
  }

  resetFilters(): void {
    this.sortOrder = 'none';
    this.currentMinPrice = this.minPrice;
    this.currentMaxPrice = this.maxPrice;
    this.filteredProducts = [...this.products];
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}