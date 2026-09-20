package org.example.socialmediaplatform.repository;

import org.example.socialmediaplatform.model.SocialGroup;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GroupRepository extends JpaRepository<SocialGroup, Long> {
}
