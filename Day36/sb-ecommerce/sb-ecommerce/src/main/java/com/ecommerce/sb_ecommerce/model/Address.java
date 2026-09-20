package com.ecommerce.sb_ecommerce.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.HashSet;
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

    @NotBlank
    @Size(min = 5, message = "Building name must be at least 5 characters")
    private String buildingName;

    @NotBlank
    @Size(min = 2, message = "City name must be at least 2 characters")
    private String city;

    @NotBlank
    @Size(min = 2, message = "Country name must be at least 2 characters")
    private String country;

    @NotBlank
    @Size(min = 6, message = "Pin code must be at least 5 characters")
    private String pinCode;

    @NotBlank
    @Size(min = 2, message = "State name must be at least 5 characters")
    private String state;

    @NotBlank
    @Size(min = 5, message = "Street name must be at least 5 characters")
    private String street;

    @ToString.Exclude //Eliminate toString from this attribute
    @ManyToMany(mappedBy = "addresses")
    private Set<User> users = new HashSet<>();

}
