package com.cafeteria.controller;

import com.cafeteria.model.Product;
import com.cafeteria.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {
    @Autowired
    private ProductService productService;
    @PostMapping("/create")
    public ResponseEntity<Void> createProducts(@RequestBody Product product){
        productService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-products")
    public List<Product> getProducts(){
       return productService.getProducts();
    }
    @GetMapping("/get-product-by-id/{id}")
    public Product getProductById(@PathVariable int id){
        return productService.getProductById(id);
    }
    @GetMapping("/get-product-by-categorie-id/{categoryId}")
    public List<Product> getProductByCategoryId(@PathVariable int categoryId) {
        return productService.getProductByCategoryId(categoryId);
    }
    @PatchMapping("/update-product-by-id/{id}")
    public Product updateProduct(@PathVariable int id,@RequestBody Product product){
        return productService.updateProduct(id,product);
    }
    @DeleteMapping("/delete-product-by-id/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable int id) {
        productService.deleteProduct(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
