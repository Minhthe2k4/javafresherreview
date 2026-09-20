package com.ecommerce.sb_ecommerce.payload;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class CartItemDTO {

    private Long cartItemId;

    private CartDTO cart;

    private ProductDTO productDTO;

    private Integer quantity;

    private Double discount;

    private Double productPrice;
}
