package com.ecommerce.sb_ecommerce.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Role {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer roleId;


    @ToString.Exclude //To avoid StackOverflowError
    @Enumerated(EnumType.STRING) //It will save the role name is the String type
    private AppRole roleName;

    public Role(AppRole roleName) {
        this.roleName = roleName;
    }

    @ManyToMany(mappedBy = "roles")
    private Set<User> users = new HashSet<>();
}
