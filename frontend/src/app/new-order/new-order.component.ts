import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { OrderService } from '../services/order.service';
import { OrderItemService } from '../services/order-item.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-new-order',
  templateUrl: './new-order.component.html',
  styleUrls: ['./new-order.component.css']
})
export class NewOrderComponent implements OnInit {
  products: Product[] = [];
  quantities: { [productId: number]: number } = {};

  // Change these values to match what your database uses.
  readonly defaultStatus = 'PENDING';
  readonly pickupTypes = ['PICKUP', 'DINE_IN'];
  pickupType = 'PICKUP';
  pickupTime = '';

  loading = false;
  saving = false;
  errorMessage = '';

  constructor(private productService: ProductService,
              private orderService: OrderService,
              private orderItemService: OrderItemService,
              private authService: AuthService,
              private router: Router) {}

  ngOnInit(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products.filter(p => p.available);
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load products:', error);
        this.errorMessage = 'Could not load products.';
        this.loading = false;
      }
    });
  }

  quantityOf(product: Product): number {
    return this.quantities[product.id] ?? 0;
  }

  increase(product: Product): void {
    this.quantities[product.id] = this.quantityOf(product) + 1;
  }

  decrease(product: Product): void {
    const q = this.quantityOf(product);
    if (q > 0) {
      this.quantities[product.id] = q - 1;
    }
  }

  // Products with quantity > 0
  get cart(): { product: Product; quantity: number }[] {
    return this.products
      .filter(p => this.quantityOf(p) > 0)
      .map(p => ({ product: p, quantity: this.quantityOf(p) }));
  }

  get total(): number {
    return this.cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  }

  placeOrder(): void {
    const user = this.authService.getUser();
    if (!user || this.cart.length === 0 || this.saving) return;

    this.saving = true;
    this.errorMessage = '';
    const lines = this.cart;

    // 1) create the order -> backend returns it with its new id
    this.orderService.createOrder({
      userId: user.id,
      total_price: this.total,
      status: this.defaultStatus,
      pickup_type: this.pickupType,
      pickup_time: this.pickupTime || null
    }).subscribe({
      next: (order) => {
        // 2) create one order item per product, all together
        forkJoin(lines.map(line => this.orderItemService.createOrderItem({
          orderId: order.id,
          productId: line.product.id,
          quantity: line.quantity,
          unit_price: line.product.price
        }))).subscribe({
          next: () => {
            this.saving = false;
            this.router.navigate(['/orders']);
          },
          error: (error) => {
            console.error('Failed to save order items:', error);
            this.errorMessage = 'The order was created but some items were not saved.';
            this.saving = false;
          }
        });
      },
      error: (error) => {
        console.error('Failed to create order:', error);
        this.errorMessage = 'Could not create the order.';
        this.saving = false;
      }
    });
  }
}
