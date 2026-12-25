package com.project.controllers;

import com.project.entity.Announcement;
import com.project.repository.AnnouncementRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/announcements")
public class AnnouncementController extends CrudController<Announcement> {
    public AnnouncementController(AnnouncementRepository repo) { super(repo); }
}
