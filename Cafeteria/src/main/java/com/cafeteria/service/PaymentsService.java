package com.cafeteria.service;

import com.cafeteria.model.Payments;

import java.util.List;

public interface PaymentsService {
    public void createPayments(Payments payments);
    public List<Payments> getPayments();
    public Payments getPaymentsById(int id);
    public Payments getPaymentsByOrderId(int orderId);
    public Payments updatePayments(int id, Payments payments);
    public void deletePayments(int id);
}
