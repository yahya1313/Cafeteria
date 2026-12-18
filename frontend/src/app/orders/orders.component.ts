import { Component, OnInit } from '@angular/core';
import { Order } from '../models/order.model';
import { OrderService } from '../services/order.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';

  showAll = false; // true = every order in the system

  // create form
  createOpen = false;
  newOrder = { userId: 0, total_price: 0, status: 'PENDING', pickup_type: 'PICKUP', pickup_time: '' };

  editingId: number | null = null;
  // values typed in the edit row
  editForm = { status: '', pickup_type: '', pickup_time: '', total_price: 0 };

  constructor(private orderService: OrderService,
              private authService: AuthService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    const user = this.authService.getUser();
    if (!user) {
      this.errorMessage = 'No logged-in user.';
      return;
    }
    this.loading = true;
    const orders$ = this.showAll
      ? this.orderService.getOrders()
      : this.orderService.getOrdersByUserId(user.id);
    orders$.subscribe({
      next: (orders: Order[]) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load orders:', error);
        this.errorMessage = 'Could not load orders.';
        this.loading = false;
      }
    });
  }

  openCreate(): void {
    const user = this.authService.getUser();
    this.newOrder = { userId: user ? user.id : 0, total_price: 0, status: 'PENDING', pickup_type: 'PICKUP', pickup_time: '' };
    this.createOpen = true;
  }

  createOrder(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.orderService.createOrder({
      userId: this.newOrder.userId,
      total_price: this.newOrder.total_price,
      status: this.newOrder.status,
      pickup_type: this.newOrder.pickup_type,
      pickup_time: this.newOrder.pickup_time || null
    }).subscribe({
      next: () => {
        this.successMessage = 'Order created.';
        this.createOpen = false;
        this.loadOrders();
      },
      error: (error) => {
        console.error('Failed to create order:', error);
        this.errorMessage = 'Could not create the order.';
      }
    });
  }

  startEdit(order: Order): void {
    this.editingId = order.id;
    this.editForm = {
      status: order.status,
      pickup_type: order.pickup_type,
      pickup_time: order.pickup_time ?? '',
      total_price: order.total_price
    };
  }

  cancelEdit(): void {
    this.editingId = null;
  }

  saveOrder(order: Order): void {
    this.errorMessage = '';
    this.successMessage = '';
    // send the full order with the edited values (empty time -> null)
    const updated: Order = {
      ...order,
      status: this.editForm.status,
      pickup_type: this.editForm.pickup_type,
      pickup_time: this.editForm.pickup_time || null,
      total_price: this.editForm.total_price
    };
    this.orderService.updateOrder(order.id, updated).subscribe({
      next: () => {
        this.successMessage = 'Order updated.';
        this.editingId = null;
        this.loadOrders();
      },
      error: (error) => {
        console.error('Failed to update order:', error);
        this.errorMessage = 'Could not update the order.';
      }
    });
  }

  deleteOrder(order: Order): void {
    if (!confirm(`Delete order #${order.id}?`)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.orderService.deleteOrder(order.id).subscribe({
      next: () => {
        this.successMessage = 'Order deleted.';
        this.loadOrders();
      },
      error: (error) => {
        console.error('Failed to delete order:', error);
        this.errorMessage = 'Could not delete the order (it may have items or a payment).';
      }
    });
  }
}
