package com.cafeteria.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Setter
@Getter
@Table(name = "orders")
public class Orders {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(name ="user_id")
    private int userId;
    private double total_price;
    private String status;
    private String pickup_type;
    private LocalTime pickup_time;
    private LocalDateTime create_at;
}
