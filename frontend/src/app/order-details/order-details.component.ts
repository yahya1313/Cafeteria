import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Order } from '../models/order.model';
import { OrderItem } from '../models/order-item.model';
import { Product } from '../models/product.model';
import { Payment } from '../models/payment.model';
import { OrderService } from '../services/order.service';
import { OrderItemService } from '../services/order-item.service';
import { ProductService } from '../services/product.service';
import { PaymentService, PaymentForm } from '../services/payment.service';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit {
  orderId = 0;
  order: Order | null = null;
  items: OrderItem[] = [];
  products: Product[] = [];
  payment: Payment | null = null;

  loading = false;
  errorMessage = '';
  successMessage = '';

  // items
  editingItemId: number | null = null;
  editQuantity = 1;
  newProductId = 0;
  newQuantity = 1;

  // payment
  readonly methods = ['CASH', 'CARD'];
  readonly statuses = ['PENDING', 'PAID', 'FAILED'];
  paymentFormOpen = false;
  paymentForm: PaymentForm = { orderId: 0, pay_method: 'CASH', pay_status: 'PENDING', amount: 0 };

  constructor(private route: ActivatedRoute,
              private router: Router,
              private orderService: OrderService,
              private orderItemService: OrderItemService,
              private productService: ProductService,
              private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.paramMap.get('id'));
    this.loading = true;
    this.loadOrder();
    this.loadItems();
    this.loadPayment();
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => this.products = products,
      error: (error) => console.error('Failed to load products:', error)
    });
  }

  // ---------- order ----------
  loadOrder(): void {
    this.orderService.getOrderById(this.orderId).subscribe({
      next: (order: Order) => {
        this.order = order;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load order:', error);
        this.errorMessage = 'Could not load the order.';
        this.loading = false;
      }
    });
  }

  // ---------- items ----------
  loadItems(afterLoad?: () => void): void {
    this.orderItemService.getItemsByOrderId(this.orderId).subscribe({
      next: (items: OrderItem[]) => {
        this.items = items;
        if (afterLoad) afterLoad();
      },
      error: (error) => {
        console.error('Failed to load items:', error);
        this.errorMessage = 'Could not load the items.';
      }
    });
  }

  productName(productId: number): string {
    const product = this.products.find(p => p.id === productId);
    return product ? product.name : 'Product #' + productId;
  }

  get itemsTotal(): number {
    return this.items.reduce((sum, i) => sum + i.quantity * i.unit_price, 0);
  }

  // After every item change, keep orders.total_price equal to the items total.
  private afterItemChange(message: string): void {
    this.successMessage = message;
    this.loadItems(() => {
      if (this.order && this.order.total_price !== this.itemsTotal) {
        this.orderService.updateOrder(this.order.id, { ...this.order, total_price: this.itemsTotal })
          .subscribe({
            next: () => this.loadOrder(),
            error: (error) => console.error('Failed to update the total:', error)
          });
      }
    });
  }

  addItem(): void {
    const product = this.products.find(p => p.id === this.newProductId);
    if (!product || this.newQuantity < 1) return;
    this.errorMessage = '';
    this.orderItemService.createOrderItem({
      orderId: this.orderId,
      productId: product.id,
      quantity: this.newQuantity,
      unit_price: product.price
    }).subscribe({
      next: () => {
        this.newProductId = 0;
        this.newQuantity = 1;
        this.afterItemChange('Item added.');
      },
      error: (error) => {
        console.error('Failed to add item:', error);
        this.errorMessage = 'Could not add the item.';
      }
    });
  }

  startEditItem(item: OrderItem): void {
    this.editingItemId = item.id;
    this.editQuantity = item.quantity;
  }

  cancelEditItem(): void {
    this.editingItemId = null;
  }

  saveItem(item: OrderItem): void {
    if (this.editQuantity < 1) return;
    this.errorMessage = '';
    this.orderItemService.updateOrderItem(item.id, { ...item, quantity: this.editQuantity }).subscribe({
      next: () => {
        this.editingItemId = null;
        this.afterItemChange('Item updated.');
      },
      error: (error) => {
        console.error('Failed to update item:', error);
        this.errorMessage = 'Could not update the item.';
      }
    });
  }

  deleteItem(item: OrderItem): void {
    if (!confirm(`Remove "${this.productName(item.productId)}" from this order?`)) return;
    this.errorMessage = '';
    this.orderItemService.deleteOrderItem(item.id).subscribe({
      next: () => this.afterItemChange('Item removed.'),
      error: (error) => {
        console.error('Failed to delete item:', error);
        this.errorMessage = 'Could not remove the item.';
      }
    });
  }

  // ---------- payment ----------
  loadPayment(): void {
    this.paymentService.getPaymentByOrderId(this.orderId).subscribe({
      next: (payment: Payment | null) => this.payment = payment,
      error: (error) => console.error('Failed to load payment:', error)
    });
  }

  openAddPayment(): void {
    this.paymentForm = {
      orderId: this.orderId,
      pay_method: 'CASH',
      pay_status: 'PENDING',
      amount: this.order ? this.order.total_price : 0
    };
    this.paymentFormOpen = true;
  }

  openEditPayment(payment: Payment): void {
    this.paymentForm = {
      orderId: payment.orderId,
      pay_method: payment.pay_method,
      pay_status: payment.pay_status,
      amount: payment.amount
    };
    this.paymentFormOpen = true;
  }

  closePaymentForm(): void {
    this.paymentFormOpen = false;
  }

  savePayment(): void {
    this.errorMessage = '';
    const existing = this.payment;
    const request$ = existing
      ? this.paymentService.updatePayment(existing.id, this.paymentForm)
      : this.paymentService.createPayment(this.paymentForm);
    request$.subscribe({
      next: () => {
        this.successMessage = existing ? 'Payment updated.' : 'Payment added.';
        this.paymentFormOpen = false;
        this.loadPayment();
      },
      error: (error) => {
        console.error('Failed to save payment:', error);
        this.errorMessage = 'Could not save the payment.';
      }
    });
  }

  deletePayment(payment: Payment): void {
    if (!confirm('Delete this payment?')) return;
    this.paymentService.deletePayment(payment.id).subscribe({
      next: () => {
        this.successMessage = 'Payment deleted.';
        this.payment = null;
      },
      error: (error) => {
        console.error('Failed to delete payment:', error);
        this.errorMessage = 'Could not delete the payment.';
      }
    });
  }

  back(): void {
    this.router.navigate(['/orders']);
  }
}
