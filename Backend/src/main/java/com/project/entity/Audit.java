package com.project.entity;

import jakarta.persistence.*;

@Entity
public class Audit implements Item {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String admin, action, at;

    public void clearId() { id = null; }
}
