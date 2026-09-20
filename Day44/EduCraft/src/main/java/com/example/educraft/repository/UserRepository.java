package com.example.educraft.repository;

import com.example.educraft.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUserName(String userName);
    Optional<User> findByEmail(String email);

    @Query("SELECT user FROM User user JOIN user.courses c WHERE c.id = ?1")
    User findUserByCourseId(Long id);
}
