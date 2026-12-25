package com.project.controllers;

import com.project.entity.Staff;
import com.project.repository.StaffRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/staff")
public class StaffController extends CrudController<Staff> {
    public StaffController(StaffRepository repo) { super(repo); }
}
