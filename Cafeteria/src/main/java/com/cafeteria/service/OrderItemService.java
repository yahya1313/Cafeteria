package com.cafeteria.service;

import com.cafeteria.model.OrderItem;

import java.util.List;

public interface OrderItemService {
    public void create(OrderItem value);
    public List<OrderItem> getOrderItem();
    public OrderItem getOrderItemById(int id);
    public List<OrderItem> getOrderItemsByOrderId(int orderId);
    public OrderItem updateOrderItem(int id, OrderItem updateOrderItem);
    public void deleteOrderItem(int id);
}
