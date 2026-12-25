package com.project.controllers;

import com.project.config.AdminGuard;
import com.project.repository.AdminRepository;
import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {
    private final AdminRepository repo;
    private final AdminGuard guard;

    public AdminAuthController(AdminRepository repo, AdminGuard guard) {
        this.repo = repo;
        this.guard = guard;
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestParam String adminId, @RequestParam String password) {
        return repo.findByAdminIdAndPassword(adminId, password)
                .filter(a -> a.isEnabled())
                .map(a -> Map.of("message", "Admin Login Successful", "token", guard.open(a)))
                .orElse(Map.of("message", "Invalid Admin ID or Password, or account disabled"));
    }
}
