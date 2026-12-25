package com.project.entity;

import jakarta.persistence.*;

@Entity
public class Announcement implements Item {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String message;

    public void clearId() { id = null; }
}
