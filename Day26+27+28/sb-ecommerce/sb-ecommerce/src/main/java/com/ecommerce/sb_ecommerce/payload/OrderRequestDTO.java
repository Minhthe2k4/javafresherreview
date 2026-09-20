package com.ecommerce.sb_ecommerce.payload;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

//Represent the request sent to the server with a view to ordering
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequestDTO {

    private Long addressId;

    private String paymentMethod;

    private String pgName;

    private String pgPaymentId;

    private String pgStatus;

    private String pgResponseMessage;
}
