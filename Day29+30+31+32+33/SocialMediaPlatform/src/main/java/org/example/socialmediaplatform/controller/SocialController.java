package org.example.socialmediaplatform.controller;

import org.apache.catalina.User;
import org.example.socialmediaplatform.model.SocialUser;
import org.example.socialmediaplatform.service.SocialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class SocialController {

    @Autowired
    private SocialService socialService;

    @GetMapping("/social/users")
    public ResponseEntity<?> getUsers() {
        return new ResponseEntity<>(socialService.getAllUsers(), HttpStatus.OK);
    }

    @PostMapping("/social/users")
    public ResponseEntity<?> saveUsers(@RequestBody SocialUser user) {
        return new ResponseEntity<>(socialService.saveUsers(user), HttpStatus.CREATED);
    }

    @DeleteMapping("/social/users/{userId}")
    public ResponseEntity<?> deleteUsers(@PathVariable Long userId) {
        try {
            socialService.deleteUserById(userId);
            return new ResponseEntity<>("Deleted successfully", HttpStatus.OK);
        } catch (ResponseStatusException e) {
            return new ResponseEntity<>(e.getReason(), e.getStatusCode());
        }
    }
}
