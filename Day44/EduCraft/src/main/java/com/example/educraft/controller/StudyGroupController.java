package com.example.educraft.controller;

import com.example.educraft.payload.GroupDTO;
import com.example.educraft.service.GroupService;
import org.hibernate.annotations.Array;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StudyGroupController {

    @Autowired
    private GroupService groupService;

    @PostMapping("/groups/{groupId}/members/{userId}")
    public ResponseEntity<?> addUserToGroup(@PathVariable Long groupId, @PathVariable Long userId) {
        GroupDTO groupDTO = groupService.addUserToGroup(groupId, userId);
        return new ResponseEntity<>(groupDTO, HttpStatus.CREATED);
    }

}
