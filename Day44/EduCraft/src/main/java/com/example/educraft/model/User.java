package com.example.educraft.model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userName;

    private String email;

    private String password;

    @ManyToMany(mappedBy = "users")
    private Set<Role> roles = new HashSet<>();

    @ToString.Exclude
    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private Profile profile;

    @ToString.Exclude
    @OneToMany(mappedBy = "user")
    private List<Course> courses = new ArrayList<>();

    @ToString.Exclude
    @OneToOne(mappedBy = "user")
    private Cart cart;

    @ToString.Exclude
    @ManyToMany
    @JoinTable(
            name = "UserGroup",
            joinColumns = @JoinColumn(name = "userId"),
            inverseJoinColumns = @JoinColumn(name = "studyGroupId")
    )
    private Set<StudyGroup> studyGroups = new HashSet<>();

    @ToString.Exclude
    @OneToMany(mappedBy = "user")
    private List<DiscussionPost> discussionPosts = new ArrayList<>();

    public void addGroup(StudyGroup studyGroup) {
        this.getStudyGroups().add(studyGroup);
        studyGroup.getUsers().add(this);
    }

    public void setProfile(Profile profile) {
        profile.setUser(this);
        this.profile = profile;
    }

    public void removeRole(Role role) {
        role.getUsers().remove(this);
        this.getRoles().remove(role);
    }

}
