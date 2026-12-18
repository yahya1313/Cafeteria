package com.cafeteria.Repository;

import com.cafeteria.model.Payments;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentsRepo extends JpaRepository<Payments,Integer> {
    Payments findByOrderId(int orderId);
}
