import { Component, OnInit } from '@angular/core';
import { OrderItem } from '../models/order-item.model';
import { OrderItemService } from '../services/order-item.service';

@Component({
  selector: 'app-order-items',
  templateUrl: './order-items.component.html',
  styleUrls: ['./order-items.component.css']
})
export class OrderItemsComponent implements OnInit {
  items: OrderItem[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';

  // filter by order id (0 = show all)
  filterOrderId: number | null = null;

  // add form
  newItem = { orderId: 0, productId: 0, quantity: 1, unit_price: 0 };

  // inline edit
  editingId: number | null = null;
  editQuantity = 1;
  editPrice = 0;

  constructor(private orderItemService: OrderItemService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';
    const request$ = this.filterOrderId
      ? this.orderItemService.getItemsByOrderId(this.filterOrderId)
      : this.orderItemService.getAllItems();
    request$.subscribe({
      next: (items: OrderItem[]) => {
        this.items = items;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load order items:', error);
        this.errorMessage = 'Could not load the order items.';
        this.loading = false;
      }
    });
  }

  clearFilter(): void {
    this.filterOrderId = null;
    this.load();
  }

  get total(): number {
    return this.items.reduce((sum, i) => sum + i.quantity * i.unit_price, 0);
  }

  add(): void {
    const n = this.newItem;
    if (n.orderId < 1 || n.productId < 1 || n.quantity < 1 || n.unit_price < 0) return;
    this.errorMessage = '';
    this.orderItemService.createOrderItem({ ...n }).subscribe({
      next: () => {
        this.successMessage = 'Item added.';
        this.newItem = { orderId: n.orderId, productId: 0, quantity: 1, unit_price: 0 };
        this.load();
      },
      error: (error) => {
        console.error('Failed to add item:', error);
        this.successMessage = '';
        this.errorMessage = 'Could not add the item.';
      }
    });
  }

  startEdit(item: OrderItem): void {
    this.editingId = item.id;
    this.editQuantity = item.quantity;
    this.editPrice = item.unit_price;
  }

  cancelEdit(): void {
    this.editingId = null;
  }

  save(item: OrderItem): void {
    if (this.editQuantity < 1 || this.editPrice < 0) return;
    this.errorMessage = '';
    this.orderItemService
      .updateOrderItem(item.id, { ...item, quantity: this.editQuantity, unit_price: this.editPrice })
      .subscribe({
        next: () => {
          this.editingId = null;
          this.successMessage = 'Item updated.';
          this.load();
        },
        error: (error) => {
          console.error('Failed to update item:', error);
          this.successMessage = '';
          this.errorMessage = 'Could not update the item.';
        }
      });
  }

  remove(item: OrderItem): void {
    if (!confirm(`Delete item #${item.id}?`)) return;
    this.errorMessage = '';
    this.orderItemService.deleteOrderItem(item.id).subscribe({
      next: () => {
        this.successMessage = 'Item deleted.';
        this.load();
      },
      error: (error) => {
        console.error('Failed to delete item:', error);
        this.successMessage = '';
        this.errorMessage = 'Could not delete the item.';
      }
    });
  }

}
