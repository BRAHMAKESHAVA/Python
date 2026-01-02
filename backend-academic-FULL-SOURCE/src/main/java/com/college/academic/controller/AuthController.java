package com.college.academic.controller;

import com.college.academic.dto.LoginRequest;
import com.college.academic.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest req) {
        return service.login(req) ? "Login Successful" : "Invalid Credentials";
    }
}
