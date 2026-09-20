package com.example.educraft.security.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SignupRequest {

    private String userName;

    private String email;

    private String password;

    private Set<String> roles = new HashSet<>();
}
