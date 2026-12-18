package com.cafeteria.service;

import com.cafeteria.model.Orders;

import java.util.List;


public interface OrderService {
    public void createOrder(Orders order);
    public List<Orders> getOrders();
    public Orders getOrderById(int id);
    public List<Orders> getOrderByUserId(int user_id);
    public Orders updateOrders(int id,Orders updateOrders);
    public void deleteOrders(int id);
}
