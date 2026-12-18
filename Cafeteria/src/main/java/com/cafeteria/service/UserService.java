package com.cafeteria.service;

import com.cafeteria.model.User;

import java.util.List;

public interface UserService {
    public void createUser(User user);
    public List<User> getUsers();
    public User getUserById(int id);
    public User updateUser(int id,User updateUser);
    public void deleteUser(int id);
}
