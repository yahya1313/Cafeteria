package com.cafeteria.controller;

import com.cafeteria.model.OrderItem;
import com.cafeteria.model.Orders;
import com.cafeteria.service.OrderItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orderItem")
public class OrderItemController {
    @Autowired
    private OrderItemService orderItemService;
    @PostMapping("/create")
    public ResponseEntity<Void> create(@RequestBody OrderItem orderItem){
        orderItemService.create(orderItem);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-orderItem")
    public List<OrderItem> getOrderItem(){
        return  orderItemService.getOrderItem();
    }
    @GetMapping("/get-orderItem-by-id/{id}")
    public OrderItem getOrderItemById(@PathVariable int id){
        return orderItemService.getOrderItemById(id);
    }
    @GetMapping("/get-orderItem-by-order-id/{orderId}")
    public List<OrderItem> getOrderItemsByOrderId(@PathVariable int orderId){
        return orderItemService.getOrderItemsByOrderId(orderId);
    }
    @PatchMapping("/update-orderItem-by-id/{id}")
    public OrderItem updateOrderItem(@PathVariable int id,
                               @RequestBody OrderItem orderItem){
        return orderItemService.updateOrderItem(id,orderItem);
    }
    @DeleteMapping("/delete-OrderItem/{id}")
    public ResponseEntity<Void> deleteOrders(@PathVariable int id){
        orderItemService.deleteOrderItem(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
