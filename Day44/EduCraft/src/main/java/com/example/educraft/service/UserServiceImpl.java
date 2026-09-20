package com.example.educraft.service;

import com.example.educraft.exception.ResourceNotFoundException;
import com.example.educraft.model.Role;
import com.example.educraft.model.User;
import com.example.educraft.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.lang.module.ResolutionException;
import java.util.List;

@Service
public class UserServiceImpl implements UserService{

    @Autowired
    private UserRepository userRepository;


    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    @Transactional
    public String deleteUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "UserId", id));

//        for(Role role: user.getRoles()) {
//            user.removeRole(role);
//        }

        if(user.getRoles() != null) {
            user.getRoles().clear();
        }

        userRepository.delete(user);

        return "Removed successfully";
    }
}
