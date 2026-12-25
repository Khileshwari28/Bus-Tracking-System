package com.project.entity;

import jakarta.persistence.*;

@Entity
public class Route implements Item {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String name, busNumber, driver, stops;

    public void clearId() { id = null; }
}
