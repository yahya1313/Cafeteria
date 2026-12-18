package com.cafeteria.service;

import com.cafeteria.model.Categories;

import java.util.List;

public interface CategoriService {
    public void createCategorries(Categories categories);
    public List<Categories> getCtegories();
    public Categories getCategoriesById(int id);
    public Categories updateCategories(int id,Categories categories);
    public void deleteCatgories(int id);
}
