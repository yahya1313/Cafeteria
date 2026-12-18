import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { Category } from '../models/category.model';
import { ProductService, ProductForm } from '../services/product.service';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  selectedCategoryId = 0; // 0 = all categories
  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  // Form state: editingId === null means "add", otherwise "edit".
  editingId: number | null = null;
  form: ProductForm = this.emptyForm();

  constructor(private productService: ProductService,
              private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  emptyForm(): ProductForm {
    return { name: '', description: '', price: 0, available: true, categoryId: 0 };
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load products:', error);
        this.errorMessage = 'Could not load products.';
        this.loading = false;
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories: Category[]) => this.categories = categories,
      error: (error) => console.error('Failed to load categories:', error)
    });
  }

  // ADD or EDIT, depending on editingId
  save(): void {
    if (this.saving) return;
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const request$: Observable<unknown> = this.editingId === null
      ? this.productService.createProduct(this.form)
      : this.productService.updateProduct(this.editingId, this.form);
    const wasEditing = this.editingId !== null;

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.successMessage = wasEditing ? 'Product updated.' : 'Product added.';
        this.cancelEdit();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Failed to save product:', error);
        this.errorMessage = 'Could not save the product.';
        this.saving = false;
      }
    });
  }

  startEdit(product: Product): void {
    this.editingId = product.id;
    this.form = {
      name: product.name,
      description: product.description,
      price: product.price,
      available: product.available,
      categoryId: product.categoryId
    };
    this.successMessage = '';
    this.errorMessage = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  deleteProduct(product: Product): void {
    if (!confirm(`Delete "${product.name}"?`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.successMessage = 'Product deleted.';
        this.loadProducts();
      },
      error: (error) => {
        console.error('Failed to delete product:', error);
        this.errorMessage = 'Could not delete the product (it may be used in an order).';
      }
    });
  }

  get filteredProducts(): Product[] {
    if (this.selectedCategoryId === 0) {
      return this.products;
    }
    return this.products.filter(p => p.categoryId === this.selectedCategoryId);
  }

  categoryName(categoryId: number): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : '';
  }
}
