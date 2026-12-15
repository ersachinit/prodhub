import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-form',
  styleUrl: './product-form.scss',
  templateUrl: './product-form.html',
})
export class ProductForm {
  private formBuilder = inject(FormBuilder);
  savedProduct = signal<{
    name: string;
    price: number;
    category: string;
    status: string;
    variants: { sku: string; option: string }[];
  } | null>(null);

  private createVarient() {
    return this.formBuilder.nonNullable.group({
      sku: ['', Validators.required],
      option: ['', Validators.required]
    });
  }

  form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(1)]],
    category: ['Electronics', Validators.required],
    status: ['', Validators.required],
    variants: this.formBuilder.nonNullable.array([this.createVarient()])
  });

  get variants() {
    return this.form.controls.variants;
  }

  addVariant() {
    this.variants.push(this.createVarient());
  }

  removeVariant(index: number) {
    if (this.variants.length > 1) {
      this.variants.removeAt(index);
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.savedProduct.set(this.form.getRawValue());
  }
}
