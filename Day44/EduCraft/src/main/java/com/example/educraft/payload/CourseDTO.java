package com.example.educraft.payload;

import com.example.educraft.model.Category;
import com.example.educraft.model.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CourseDTO {

    private Long id;

    @NotBlank(message = "Title khong duoc de trong")
    @Size(max = 100, message = "Title khong duoc vuot qua 100 ky tu" )
    private String title;

    @NotBlank(message = "description khong duoc de trong")
    private String description;

    @NotNull
    @Positive(message = "price phai lon hon 0")
    private Double price;

    @NotBlank(message = "phai co image")
    private String image;

    @NotNull(message = "quantity khong duoc de trong")
    @PositiveOrZero(message = "quantity phai lon hon hoac bang 0")
    private Integer quantity;
}
