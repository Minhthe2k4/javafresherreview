package com.ecommerce.sb_ecommerce.payload;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class OrderDTO {

    private Long orderId;

    private String email;

    private List<OrderItemDTO> orderItemDTOS = new ArrayList<>();

    private LocalDate orderDate;

    private PaymentDTO payment;

    private Double totalAmount;

    private String orderStatus;

    private Long addressId;
}
