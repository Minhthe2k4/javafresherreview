package org.example.socialmediaplatform.repository;

import org.example.socialmediaplatform.model.SocialPost;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostRepository extends JpaRepository<SocialPost, Long> {
}
