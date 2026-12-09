import { Component, computed, signal } from '@angular/core';
import { StatusBadge } from '../../../shared/components/status-badge/status-badge';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  status: string;
}

@Component({
  selector: 'app-product-list',
  imports: [StatusBadge],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  searchText = signal('');
  products = signal<Product[]>([
    { id: 1, name: 'ProBook Laptop 15"', category: 'Electronics', price: 75000, status: 'Published' },
    { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: 1200, status: 'Draft' },
    { id: 3, name: '4K Monitor 27"', category: 'Electronics', price: 32000, status: 'In Review' },
  ]);
  filteredProducts = computed(() => {
    const query = this.searchText().trim().toLowerCase();
    if (!query) return this.products();
    return this.products().filter(product => product.name.toLowerCase().includes(query));
  });
  totalCount = computed(() => this.filteredProducts().length);
  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchText.set(value);
  }
}
