package com.college.academic.service;

import com.college.academic.dto.LoginRequest;
import com.college.academic.entity.Admin;
import com.college.academic.repository.AdminRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final AdminRepository repo;

    public AuthService(AdminRepository repo) {
        this.repo = repo;
    }

    public boolean login(LoginRequest req) {
        Admin admin = repo.findByUsername(req.getUsername());
        return admin != null && admin.getPassword().equals(req.getPassword());
    }
}
