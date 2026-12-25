package com.project.controllers;

import com.project.entity.Route;
import com.project.repository.RouteRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/routes")
public class RouteController extends CrudController<Route> {
    public RouteController(RouteRepository repo) { super(repo); }
}
