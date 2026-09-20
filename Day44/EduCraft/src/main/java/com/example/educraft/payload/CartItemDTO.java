package com.example.educraft.payload;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItemDTO {

    private Long id;

    private Integer quantity;

    private Double productPrice;

    private CartDTO cart;

    private CourseDTO course;
}
