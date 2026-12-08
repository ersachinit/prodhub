import { Component } from '@angular/core';
import { StatusBadge } from '../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-product-list',
  imports: [StatusBadge],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {}
