package com.cafeteria.controller;

import com.cafeteria.Repository.UserRepo;
import com.cafeteria.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private UserRepo userRepo;

    // Protected endpoint: Angular calls it right after the login form is submitted.
    // 200 = credentials are valid, 401 = wrong email/password.
    @GetMapping("/me")
    public MeResponse me(Authentication authentication) {
        User user = userRepo.findByEmail(authentication.getName()).orElseThrow();
        return new MeResponse(user.getId(), user.getFullName(), user.getEmail());
    }

    public record MeResponse(int id, String fullName, String email) {}
}
