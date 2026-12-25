package com.project.controllers;

import com.project.repository.AuditRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/audit")
public class AuditController {
    private final AuditRepository repo;

    public AuditController(AuditRepository repo) { this.repo = repo; }

    @GetMapping
    public java.util.List<com.project.entity.Audit> recent() {
        return repo.findAll(org.springframework.data.domain.PageRequest.of(0, 100,
                org.springframework.data.domain.Sort.by("id").descending())).getContent();
    }
}
