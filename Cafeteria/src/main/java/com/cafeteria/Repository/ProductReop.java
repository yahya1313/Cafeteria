package com.cafeteria.Repository;

import com.cafeteria.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductReop extends JpaRepository<Product,Integer> {
    List<Product> findByCategoryId(int categoryId);
}
