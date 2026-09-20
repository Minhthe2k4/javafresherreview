package com.example.educraft.service;


import com.example.educraft.exception.ResourceNotFoundException;
import com.example.educraft.model.StudyGroup;
import com.example.educraft.model.User;
import com.example.educraft.payload.GroupDTO;
import com.example.educraft.payload.MemberDTO;
import com.example.educraft.repository.StudyGroupRepository;
import com.example.educraft.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.stream.Collectors;

@Service
public class GroupServiceImpl implements  GroupService{

    @Autowired
    private StudyGroupRepository studyGroupRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public GroupDTO addUserToGroup(Long groupId, Long userId) {
        User addedUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "UserId", userId));

        StudyGroup group = studyGroupRepository.findById(groupId)
                .orElseThrow(() -> new ResourceNotFoundException("Group", "GroupId", groupId));


        group.addMember(addedUser);
        studyGroupRepository.save(group);

        Set<MemberDTO> memberDTOSet = group.getUsers().stream()
                .map(member -> {
                    return modelMapper.map(member, MemberDTO.class);
                }).collect(Collectors.toSet());

        GroupDTO groupDTO = modelMapper.map(group, GroupDTO.class);
        groupDTO.setMember(memberDTOSet);

        return groupDTO;

    }
}
