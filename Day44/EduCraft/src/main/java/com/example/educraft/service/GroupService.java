package com.example.educraft.service;

import com.example.educraft.payload.GroupDTO;

public interface GroupService {
    GroupDTO addUserToGroup(Long groupId, Long userId);
}
