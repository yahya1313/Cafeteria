package com.cafeteria.controller;

import com.cafeteria.model.Payments;
import com.cafeteria.service.PaymentsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payments")
public class PaymentsController {
    @Autowired
    private PaymentsService paymentsService;
    @PostMapping("/create")
    public ResponseEntity<Void> createPayments(@RequestBody Payments payment) {
        paymentsService.createPayments(payment);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-Payments")
    public List<Payments> getPayments(){
        return paymentsService.getPayments();
    }
    @GetMapping("/get-by-id/{id}")
    public Payments getPaymentsById(@PathVariable int id){
        return paymentsService.getPaymentsById(id);
    }
    @GetMapping("/get-paymetns-bi-order-id/{order_id}")
    public Payments getPaymentsByOrderId(@PathVariable int order_id){
        return paymentsService.getPaymentsByOrderId(order_id);
    }
    @PatchMapping("/update-payments-by-id/{id}")
    public Payments updatePayments(@PathVariable int id,@RequestBody Payments payments){
        return paymentsService.updatePayments(id,payments);
    }
    @DeleteMapping("/delete-Payments/{id}")
    public ResponseEntity<Void> deletePayments(@PathVariable int id){
        paymentsService.deletePayments(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

}
