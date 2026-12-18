package com.cafeteria.service;

import com.cafeteria.Repository.PaymentsRepo;
import com.cafeteria.model.Payments;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@Service
public class PaymentsServiceImple implements PaymentsService{
    @Autowired
    private PaymentsRepo paymentsRepo;

    @Override
    public void createPayments(Payments payments) {
        paymentsRepo.save(payments);
    }

    @Override
    public List<Payments> getPayments() {
        return paymentsRepo.findAll();
    }

    @Override
    public Payments getPaymentsById(int id) {
        return paymentsRepo.findById(id).get();
    }

    @Override
    public Payments getPaymentsByOrderId(int order_id) {
        return paymentsRepo.findByOrderId(order_id);
    }
    @Override
    public Payments updatePayments(int id, Payments updatePayments) {
        Payments oldPayments = paymentsRepo.findById(id).get();
        oldPayments.setAmount(updatePayments.getAmount());
        oldPayments.setPay_method(updatePayments.getPay_method());
        oldPayments.setPay_status(updatePayments.getPay_status());
        return paymentsRepo.save(oldPayments);
    }

    @Override
    public void deletePayments(int id) {
        paymentsRepo.deleteById(id);
    }
}
