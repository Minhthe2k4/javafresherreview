package org.example.socialmediaplatform.repository;

import org.example.socialmediaplatform.model.SocialProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfileRepository extends JpaRepository<SocialProfile, Long> {
}
