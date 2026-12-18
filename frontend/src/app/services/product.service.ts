import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';

// The data the form sends (the database generates the id).
export type ProductForm = Omit<Product, 'id'>;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = environment.apiUrl + '/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/get-products`);
  }

  // POST /products/create  -> 201 Created (empty body)
  createProduct(product: ProductForm): Observable<unknown> {
    return this.http.post<unknown>(`${this.apiUrl}/create`, product);
  }

  // PATCH /products/update-product-by-id/{id}
  updateProduct(id: number, product: ProductForm): Observable<Product> {
    return this.http.patch<Product>(`${this.apiUrl}/update-product-by-id/${id}`, product);
  }

  // DELETE /products/delete-product-by-id/{id} -> 204 No Content
  deleteProduct(id: number): Observable<unknown> {
    return this.http.delete<unknown>(`${this.apiUrl}/delete-product-by-id/${id}`);
  }
}
