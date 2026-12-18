import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Payment } from '../models/payment.model';

export interface PaymentForm {
  orderId: number;
  pay_method: string;
  pay_status: string;
  amount: number;
}

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly apiUrl = environment.apiUrl + '/payments';

  constructor(private http: HttpClient) {}

  getPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/get-Payments`);
  }

  // Returns null (empty body) when the order has no payment yet.
  getPaymentByOrderId(orderId: number): Observable<Payment | null> {
    return this.http.get<Payment | null>(`${this.apiUrl}/get-paymetns-bi-order-id/${orderId}`);
  }

  createPayment(payment: PaymentForm): Observable<unknown> {
    return this.http.post<unknown>(`${this.apiUrl}/create`, payment);
  }

  // The backend updates amount, pay_method and pay_status.
  updatePayment(id: number, payment: PaymentForm): Observable<Payment> {
    return this.http.patch<Payment>(`${this.apiUrl}/update-payments-by-id/${id}`, payment);
  }

  deletePayment(id: number): Observable<unknown> {
    return this.http.delete<unknown>(`${this.apiUrl}/delete-Payments/${id}`);
  }
}
