package com.example.educraft.service;

import com.example.educraft.model.User;

import java.util.List;

public interface UserService {
    List<User> getAllUsers();

    String deleteUserById(Long id);
}
