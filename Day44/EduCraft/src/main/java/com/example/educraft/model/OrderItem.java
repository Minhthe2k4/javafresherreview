package com.example.educraft.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer quantity;

    private Double orderedProductPrice;

       
    @ManyToOne
    @JoinColumn(name = "orderId")
    private Order order;


    @ManyToOne
    @JoinColumn(name = "courseId")
    private Course course;
}
