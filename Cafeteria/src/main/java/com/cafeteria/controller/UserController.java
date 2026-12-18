package com.cafeteria.controller;

import com.cafeteria.model.User;
import com.cafeteria.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {
    @Autowired
    private UserService userService;
    @PostMapping("/create")
    public ResponseEntity<Void> createUser(@RequestBody User user){
        userService.createUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-users")
    public List<User> getUsers(){
        return userService.getUsers();
    }
    @GetMapping("/get-user-by-id/{id}")
    public User getUserById(@PathVariable int id){
       return userService.getUserById(id);
    }
    @PatchMapping("/update-user-by-id/{id}")
    public User updateUser(@PathVariable int id,
                           @RequestBody User user) {
       return userService.updateUser(id,user);
    }
    @DeleteMapping("/delete-user-by-id/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable int id){
        userService.deleteUser(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
