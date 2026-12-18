import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment.model';
import { PaymentService, PaymentForm } from '../services/payment.service';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css']
})
export class PaymentsComponent implements OnInit {
  payments: Payment[] = [];
  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  // Suggestions only: the input accepts any value used in your database.
  readonly methods = ['CASH', 'CARD'];
  readonly statuses = ['PENDING', 'PAID', 'FAILED'];

  editingId: number | null = null;
  form: PaymentForm = this.emptyForm();

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  emptyForm(): PaymentForm {
    return { orderId: 0, pay_method: 'CASH', pay_status: 'PENDING', amount: 0 };
  }

  loadPayments(): void {
    this.loading = true;
    this.paymentService.getPayments().subscribe({
      next: (payments: Payment[]) => {
        this.payments = payments;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load payments:', error);
        this.errorMessage = 'Could not load payments.';
        this.loading = false;
      }
    });
  }

  save(): void {
    if (this.saving) return;
    this.errorMessage = '';
    this.successMessage = '';

    const editedId = this.editingId;
    if (editedId === null && this.payments.some(p => p.orderId === this.form.orderId)) {
      this.errorMessage = 'This order already has a payment. Edit it instead.';
      return;
    }
    this.saving = true;
    const request$: Observable<unknown> = editedId === null
      ? this.paymentService.createPayment(this.form)
      : this.paymentService.updatePayment(editedId, this.form);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.successMessage = editedId === null ? 'Payment added.' : 'Payment updated.';
        this.cancelEdit();
        this.loadPayments();
      },
      error: (error) => {
        console.error('Failed to save payment:', error);
        this.errorMessage = 'Could not save the payment (check that the order exists).';
        this.saving = false;
      }
    });
  }

  startEdit(payment: Payment): void {
    this.editingId = payment.id;
    this.form = {
      orderId: payment.orderId,
      pay_method: payment.pay_method,
      pay_status: payment.pay_status,
      amount: payment.amount
    };
    this.successMessage = '';
    this.errorMessage = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  deletePayment(payment: Payment): void {
    if (!confirm(`Delete payment #${payment.id}?`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.paymentService.deletePayment(payment.id).subscribe({
      next: () => {
        this.successMessage = 'Payment deleted.';
        this.loadPayments();
      },
      error: (error) => {
        console.error('Failed to delete payment:', error);
        this.errorMessage = 'Could not delete the payment.';
      }
    });
  }
}
