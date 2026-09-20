package org.example.socialmediaplatform.service;


import org.example.socialmediaplatform.model.SocialUser;
import org.example.socialmediaplatform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SocialService {

    @Autowired
    private UserRepository userRepository;

    public List<SocialUser> getAllUsers() {
        return userRepository.findAll();
    }

    public SocialUser saveUsers(SocialUser user) {
        return userRepository.save(user);
    }

    public SocialUser deleteUserById(Long userId) {
        SocialUser deleteUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        userRepository.delete(deleteUser);
        return deleteUser;
    }
}
