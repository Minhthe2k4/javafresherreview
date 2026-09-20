package com.example.educraft.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;

    private String bio;

    private String avatarUrl;

    @OneToOne
    @JoinColumn(name = "userId")
    @JsonIgnore
    private User user;

    public void setUser(User user) {
        user.setProfile(this);
        this.user = user;
    }
}
