package com.example.educraft.payload;

import com.example.educraft.model.Course;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderItemDTO {

    private Long id;

    private Integer quantity;

    private Double orderedProductPrice;

    private CourseDTO course;
}
