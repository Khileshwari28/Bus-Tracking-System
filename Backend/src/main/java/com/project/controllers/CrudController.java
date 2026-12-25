package com.project.controllers;

import com.project.entity.Item;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.*;

public abstract class CrudController<T extends Item> {
    private final JpaRepository<T, Long> repo;

    protected CrudController(JpaRepository<T, Long> repo) { this.repo = repo; }

    @GetMapping
    public List<T> all() { return repo.findAll(); }

    @PostMapping
    public T add(@RequestBody T item) {
        item.clearId();
        return repo.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
