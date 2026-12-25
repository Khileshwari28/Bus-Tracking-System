package com.project.controllers;

import com.project.entity.Admin;
import com.project.repository.AdminRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin/admins")
public class AdminUserController {
    private final AdminRepository repo;

    public AdminUserController(AdminRepository repo) { this.repo = repo; }

    public record NewAdmin(String adminId, String password) {}

    @GetMapping
    public List<Admin> all() { return repo.findAll(); }

    @PostMapping
    public Admin add(@RequestAttribute("admin") Admin me, @RequestBody NewAdmin body) {
        if (body.adminId() == null || body.adminId().isBlank() || body.password() == null || body.password().length() < 8
                || repo.findByAdminId(body.adminId()).isPresent())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        Admin a = new Admin();
        a.setAdminId(body.adminId());
        a.setPassword(body.password());
        return repo.save(a);
    }

    @PutMapping("/{id}/toggle")
    public void toggle(@RequestAttribute("admin") Admin me, @PathVariable Long id) {
        Admin a = repo.findById(id).orElseThrow();
        if (a.getId().equals(me.getId()))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        a.setEnabled(!a.isEnabled());
        repo.save(a);
    }
}
