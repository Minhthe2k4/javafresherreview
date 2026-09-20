package com.ecommerce.sb_ecommerce.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Address {

    public Address(String street, String state, String pinCode, String city, String buildingName, String country) {

        this.street = street;
        this.state = state;
        this.pinCode = pinCode;
        this.city = city;
        this.buildingName = buildingName;
        this.country = country;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long addressId;

    private String buildingName;

    private String city;

    private String country;

    private String pinCode;

    private String state;
    
    private String street;

    @ToString.Exclude //Eliminate toString from this attribute
    @ManyToMany(mappedBy = "addresses")
    private Set<User> users = new HashSet<>();

    @OneToMany(mappedBy = "address")
    private List<OrderItem> orderItems = new ArrayList<>();

}
