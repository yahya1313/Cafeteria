package com.cafeteria.service;

import com.cafeteria.Repository.OrderItemRepo;
import com.cafeteria.model.OrderItem;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderItemServiceImple implements OrderItemService{
    @Autowired
    private OrderItemRepo orderItemRepo;
    @Override
    public void create(OrderItem orderItem) {
        orderItemRepo.save(orderItem);
    }

    @Override
    public List<OrderItem> getOrderItem() {
        return orderItemRepo.findAll();
    }

    @Override
    public OrderItem getOrderItemById(int id) {
        return orderItemRepo.findById(id).get();
    }

    @Override
    public List<OrderItem> getOrderItemsByOrderId(int orderId) {
        return orderItemRepo.findByOrderId(orderId);
    }

    @Override
    public OrderItem updateOrderItem(int id, OrderItem updateOrderItem) {
        OrderItem oldOrderItem = orderItemRepo.findById(id).get();
        oldOrderItem.setUnit_price(updateOrderItem.getUnit_price());
        oldOrderItem.setQuantity(updateOrderItem.getQuantity());
        return orderItemRepo.save(oldOrderItem);
    }

    @Override
    public void deleteOrderItem(int id) {
        orderItemRepo.deleteById(id);
    }
}
