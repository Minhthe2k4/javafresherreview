package com.ecommerce.sb_ecommerce.repository;

import com.ecommerce.sb_ecommerce.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUserName(String userName);

    boolean existsByUserName(@NotBlank @Size(min = 3, max = 20, message = "Username must have from 3 to 20 words") String username);

    boolean existsByEmail(@Email @NotBlank @Size(max = 50) String email);
}
