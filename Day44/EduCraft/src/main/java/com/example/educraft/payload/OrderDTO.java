package com.example.educraft.payload;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderDTO {

    private Long id;

    private Date orderDate;

    private Double totalAmount;

    private String status;

    private Set<OrderItemDTO> orderItems = new HashSet<>();
}
