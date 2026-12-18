package com.cafeteria.controller;

import com.cafeteria.model.Orders;
import com.cafeteria.service.OrderService;
import org.aspectj.lang.annotation.DeclareMixin;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrdersController {
    @Autowired
    private OrderService orderService;

    @PostMapping("/create")
    public ResponseEntity<Void> createOrders(@RequestBody Orders orders){
        orderService.createOrder(orders);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-orders")
    public List<Orders> getOrders(){
        return  orderService.getOrders();
    }
    @GetMapping("/get-order-by-id/{id}")
    public Orders getOrderById(@PathVariable int id){
        return orderService.getOrderById(id);
    }
    @GetMapping("/get-orders-by-user-id/{user_id}")
    public List<Orders> getOrderByUserId(@PathVariable int user_id){
        return orderService.getOrderByUserId(user_id);
    }
    @PatchMapping("/update-orders-by-id/{id}")
    public Orders updateOrders(@PathVariable int id,
                               @RequestBody Orders orders){
        return orderService.updateOrders(id,orders);
    }
    @DeleteMapping("/delete-orders-by-id/{id}")
    public ResponseEntity<Void> deleteOrders(@PathVariable int id){
        orderService.deleteOrders(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
