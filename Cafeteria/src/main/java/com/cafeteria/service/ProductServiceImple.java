package com.cafeteria.service;

import com.cafeteria.Repository.ProductReop;
import com.cafeteria.model.Product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServiceImple implements ProductService{
    @Autowired
    private ProductReop productReop;

    @Override
    public void createProduct(Product product) {
        productReop.save(product);
    }

    @Override
    public List<Product> getProducts(){
        return productReop.findAll();
    }

    @Override
    public Product getProductById(int id) {
        return productReop.findById(id).get();
    }

    @Override
    public List<Product> getProductByCategoryId(int category_id) {
        return productReop.findByCategoryId(category_id);
    }

    @Override
    public Product updateProduct(int id, Product updateProduct) {
        Product oldProduct = productReop.findById(id).get();
        oldProduct.setName(updateProduct.getName());
        oldProduct.setDescription(updateProduct.getDescription());
        oldProduct.setAvailable(updateProduct.isAvailable());
        oldProduct.setPrice(updateProduct.getPrice());
        return productReop.save(oldProduct);
    }

    @Override
    public void deleteProduct(int id) {
        productReop.deleteById(id);
    }
}
