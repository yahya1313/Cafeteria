package com.cafeteria.service;

import com.cafeteria.Repository.OrderRepo;
import com.cafeteria.model.Orders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderServiceImple implements OrderService{
    @Autowired
    private OrderRepo orderRepo;

    @Override
    public void createOrder(Orders order) {
        orderRepo.save(order);
    }

    @Override
    public List<Orders> getOrders(){
        return orderRepo.findAll();
    }

    @Override
    public Orders getOrderById(int id) {
        return orderRepo.findById(id).get();
    }

    @Override
    public List<Orders> getOrderByUserId(int user_id) {
        return orderRepo.findByUserId(user_id);
    }

    @Override
    public Orders updateOrders(int id, Orders updateOrders) {
        Orders oldOrders = orderRepo.findById(id).get();
        oldOrders.setTotal_price(updateOrders.getTotal_price());
        oldOrders.setStatus(updateOrders.getStatus());
        oldOrders.setPickup_type(updateOrders.getPickup_type());
        oldOrders.setPickup_time(updateOrders.getPickup_time());
        return orderRepo.save(oldOrders);
    }

    @Override
    public void deleteOrders(int id) {
        orderRepo.deleteById(id);
    }
}
