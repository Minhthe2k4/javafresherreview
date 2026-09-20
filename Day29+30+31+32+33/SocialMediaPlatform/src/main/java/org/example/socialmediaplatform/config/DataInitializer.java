package org.example.socialmediaplatform.config;

import org.example.socialmediaplatform.model.SocialGroup;
import org.example.socialmediaplatform.model.SocialPost;
import org.example.socialmediaplatform.model.SocialProfile;
import org.example.socialmediaplatform.model.SocialUser;
import org.example.socialmediaplatform.repository.GroupRepository;
import org.example.socialmediaplatform.repository.PostRepository;
import org.example.socialmediaplatform.repository.ProfileRepository;
import org.example.socialmediaplatform.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    private final GroupRepository groupRepository;
    private final PostRepository postRepository;
    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    public DataInitializer(GroupRepository groupRepository, PostRepository postRepository, ProfileRepository profileRepository, UserRepository userRepository) {
        this.groupRepository = groupRepository;
        this.postRepository = postRepository;
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @Bean
    public CommandLineRunner initializeData() {
        return (args -> {
            // 1. Khởi tạo đối tượng (Chưa set quan hệ vội)
            SocialUser user1 = new SocialUser();
            SocialUser user2 = new SocialUser();
            SocialUser user3 = new SocialUser();

            SocialGroup group1 = new SocialGroup();
            SocialGroup group2 = new SocialGroup();

            // 2. Lưu đối tượng độc lập trước (lấy ID từ DB)
            userRepository.save(user1);
            userRepository.save(user2);
            userRepository.save(user3);

            groupRepository.save(group1);
            groupRepository.save(group2);

            // 3. Thiết lập quan hệ (Lúc này các đối tượng ĐÃ CÓ ID)
            group1.getUsers().add(user1);
            group1.getUsers().add(user2);
            group2.getUsers().add(user2);
            group2.getUsers().add(user3);

            groupRepository.save(group1);
            groupRepository.save(group2);

            user1.getGroups().add(group1);
            user2.getGroups().add(group1);
            user2.getGroups().add(group2);
            user3.getGroups().add(group2);

            userRepository.save(user1);
            userRepository.save(user2);
            userRepository.save(user3);


            // 4. Khởi tạo và thiết lập quan hệ cho đối tượng phụ thuộc
            SocialPost post1 = new SocialPost(); post1.setSocialUser(user1);
            SocialPost post2 = new SocialPost(); post2.setSocialUser(user1);
            SocialPost post3 = new SocialPost(); post3.setSocialUser(user3);

            SocialProfile profileUser1 = new SocialProfile(); profileUser1.setUser(user1);
            SocialProfile profileUser2 = new SocialProfile(); profileUser2.setUser(user2);
            SocialProfile profileUser3 = new SocialProfile(); profileUser3.setUser(user3);

            // 5. Lưu các đối tượng phụ thuộc sau
            postRepository.save(post1);
            postRepository.save(post2);
            postRepository.save(post3);

            profileRepository.save(profileUser1);
            profileRepository.save(profileUser2);
            profileRepository.save(profileUser3);


            //Fetch types
            //Conclusion: it can be seen that only user and also profile will show full value when not adding custom fetchtype because they are set "eager" as default
            System.out.println("Fetching user info");
            userRepository.findById(1L);

        });
    }


}
