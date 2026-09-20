package com.example.educraft.repository;

import com.example.educraft.model.StudyGroup;
import com.example.educraft.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Set;

@Repository
public interface StudyGroupRepository extends JpaRepository<StudyGroup, Long> {

    @Query("SELECT user FROM StudyGroup g JOIN g.users user WHERE g.id = ?1")
    Set<User> findUserByGroupId(Long groupId);
}
