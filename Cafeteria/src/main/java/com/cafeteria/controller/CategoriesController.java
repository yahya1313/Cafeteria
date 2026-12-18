package com.cafeteria.controller;

import com.cafeteria.model.Categories;
import com.cafeteria.service.CategoriService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categories")
public class CategoriesController {
    @Autowired
    private CategoriService categoriService;
    @PostMapping("/create")
    public ResponseEntity<Void> createCategorries(@RequestBody Categories categories){
        categoriService.createCategorries(categories);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-categories")
    public List<Categories> getCtegories(){
        return  categoriService.getCtegories();
    }
    @GetMapping("/get-categories-by-id/{id}")
    public Categories getCategoriesById(@PathVariable int id){
        return categoriService.getCategoriesById(id);
    }
    @PatchMapping("/update-categories-by-id/{id}")
    public Categories updateOrderItem(@PathVariable int id,
                                     @RequestBody Categories categories){
        return categoriService.updateCategories(id,categories);
    }
    @DeleteMapping("/delete-categories-by-id/{id}")
    public ResponseEntity<Void> deleteOrders(@PathVariable int id){
        categoriService.deleteCatgories(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
