package org.example.socialmediaplatform.repository;

import org.example.socialmediaplatform.model.SocialUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<SocialUser, Long> {
}
