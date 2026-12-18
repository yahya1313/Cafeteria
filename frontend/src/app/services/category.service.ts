import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category } from '../models/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly apiUrl = environment.apiUrl + '/categories';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/get-categories`);
  }

  createCategory(name: string): Observable<unknown> {
    return this.http.post<unknown>(`${this.apiUrl}/create`, { name });
  }

  updateCategory(id: number, name: string): Observable<Category> {
    return this.http.patch<Category>(`${this.apiUrl}/update-categories-by-id/${id}`, { name });
  }

  deleteCategory(id: number): Observable<unknown> {
    return this.http.delete<unknown>(`${this.apiUrl}/delete-categories-by-id/${id}`);
  }
}
