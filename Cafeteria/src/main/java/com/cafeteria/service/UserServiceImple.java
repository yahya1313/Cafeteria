package com.cafeteria.service;

import com.cafeteria.Repository.UserRepo;
import com.cafeteria.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImple implements UserService{
    @Autowired
    private UserRepo userRepo;

    @Override
    public void createUser(User user){
        userRepo.save(user);
    }

    @Override
    public List<User> getUsers() {
        return userRepo.findAll();
    }

    @Override
    public User getUserById(int id){
        return userRepo.findById(id).get();
    }

    @Override
    public User updateUser(int id, User updateUser) {
        User oldUser = userRepo.findById(id).get();
        oldUser.setFullName(updateUser.getFullName());
        oldUser.setEmail(updateUser.getEmail());
        oldUser.setPassword(updateUser.getPassword());
        return userRepo.save(oldUser);
    }

    @Override
    public void deleteUser(int id) {
        userRepo.deleteById(id);
    }
}
