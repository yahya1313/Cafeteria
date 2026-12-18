import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { OrderItem } from '../models/order-item.model';

@Injectable({ providedIn: 'root' })
export class OrderItemService {
  private readonly apiUrl = environment.apiUrl + '/orderItem';

  constructor(private http: HttpClient) {}

  getAllItems(): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(`${this.apiUrl}/get-orderItem`);
  }

  getItemsByOrderId(orderId: number): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(`${this.apiUrl}/get-orderItem-by-order-id/${orderId}`);
  }

  createOrderItem(item: Omit<OrderItem, 'id'>): Observable<unknown> {
    return this.http.post<unknown>(`${this.apiUrl}/create`, item);
  }

  // The backend updates quantity and unit_price.
  updateOrderItem(id: number, item: OrderItem): Observable<OrderItem> {
    return this.http.patch<OrderItem>(`${this.apiUrl}/update-orderItem-by-id/${id}`, item);
  }

  deleteOrderItem(id: number): Observable<unknown> {
    return this.http.delete<unknown>(`${this.apiUrl}/delete-OrderItem/${id}`);
  }
}
