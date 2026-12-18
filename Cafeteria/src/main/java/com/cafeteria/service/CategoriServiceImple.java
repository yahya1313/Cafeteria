package com.cafeteria.service;

import com.cafeteria.Repository.CategoriesRepo;
import com.cafeteria.model.Categories;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoriServiceImple implements CategoriService{
    @Autowired
    private CategoriesRepo categoriesRepo;

    @Override
    public void createCategorries(Categories categories){
        categoriesRepo.save(categories);
    }

    @Override
    public List<Categories> getCtegories() {
        return categoriesRepo.findAll();
    }

    @Override
    public Categories getCategoriesById(int id){
        return categoriesRepo.findById(id).get();
    }

    @Override
    public Categories updateCategories(int id, Categories updateCategories) {
        Categories oldCatgories = categoriesRepo.findById(id).get();
        oldCatgories.setName(updateCategories.getName());
        return categoriesRepo.save(oldCatgories);
    }

    @Override
    public void deleteCatgories(int id) {
        categoriesRepo.deleteById(id);

    }
}
