import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';

  name = '';                       // text in the add/edit input
  editingId: number | null = null; // null = add mode

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.categoryService.getCategories().subscribe({
      next: (categories: Category[]) => {
        this.categories = categories;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load categories:', error);
        this.errorMessage = 'Could not load categories.';
        this.loading = false;
      }
    });
  }

  save(): void {
    const name = this.name.trim();
    if (!name) return;
    this.errorMessage = '';
    this.successMessage = '';

    const request$: Observable<unknown> = this.editingId === null
      ? this.categoryService.createCategory(name)
      : this.categoryService.updateCategory(this.editingId, name);
    const wasEditing = this.editingId !== null;

    request$.subscribe({
      next: () => {
        this.successMessage = wasEditing ? 'Category updated.' : 'Category added.';
        this.cancelEdit();
        this.loadCategories();
      },
      error: (error) => {
        console.error('Failed to save category:', error);
        this.errorMessage = 'Could not save the category.';
      }
    });
  }

  startEdit(category: Category): void {
    this.editingId = category.id;
    this.name = category.name;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.name = '';
  }

  deleteCategory(category: Category): void {
    if (!confirm(`Delete "${category.name}"?`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.categoryService.deleteCategory(category.id).subscribe({
      next: () => {
        this.successMessage = 'Category deleted.';
        this.loadCategories();
      },
      error: (error) => {
        console.error('Failed to delete category:', error);
        this.errorMessage = 'Could not delete the category (it may still have products).';
      }
    });
  }
}
