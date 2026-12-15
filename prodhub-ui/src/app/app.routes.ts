import { Routes } from '@angular/router';
import { ProductForm } from './features/products/product-form/product-form';
import { ProductList } from './features/products/product-list/product-list';

export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'products/new', component: ProductForm },
];
