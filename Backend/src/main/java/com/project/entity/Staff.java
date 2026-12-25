package com.project.entity;

import jakarta.persistence.*;

@Entity
public class Staff implements Item {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String name, duty, phone;

    public void clearId() { id = null; }
}
