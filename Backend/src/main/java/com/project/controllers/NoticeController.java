package com.project.controllers;

import com.project.entity.Announcement;
import com.project.repository.AnnouncementRepository;
import org.springframework.web.bind.annotation.*;

@RestController
public class NoticeController {
    private final AnnouncementRepository repo;

    public NoticeController(AnnouncementRepository repo) { this.repo = repo; }

    @GetMapping("/api/announcements")
    public java.util.List<Announcement> all() { return repo.findAll(); }
}
