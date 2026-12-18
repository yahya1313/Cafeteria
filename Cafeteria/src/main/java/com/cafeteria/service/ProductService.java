package com.cafeteria.service;

import com.cafeteria.model.Product;

import java.util.List;

public interface ProductService {
    public void createProduct(Product product);
    public List<Product> getProducts();
    public Product getProductById(int id);
    public List<Product> getProductByCategoryId(int categoryId);
    public Product updateProduct(int id,Product updateProduct);
    public void deleteProduct(int id);
}
