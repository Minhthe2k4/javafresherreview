package org.example.socialmediaplatform.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class SocialUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //In a @OneToOne bidirectional relationship, we must designate one side as the "owner"(the side holding the foreign key)
    //And the other as the "inverse" side(using mappedBy)
    //    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
    @OneToOne(mappedBy = "user", cascade = {CascadeType.REMOVE, CascadeType.PERSIST, CascadeType.MERGE})
    private SocialProfile socialProfile;

    //When it comes to @OneToMany and @ManyToOne, the mechanism is also the same, but
    //the owner side is always the @ManyToOne side, and the inverse side is always the @OneToMany side
    @OneToMany(mappedBy = "socialUser", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    private List<SocialPost> posts = new ArrayList<>();


    //The owner side will have the right to save the link into database
    //JoinColum is used to define the foreign key for the entity when you are defining the relationship
    //InverseJoinColumn defines the foreign key for the other entity that you are defining the relationship
    //Use Set<> because we want unique groups over here
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_group",
            joinColumns = @JoinColumn(name = "user_id"), //-> The foreign key for User entity
            inverseJoinColumns = @JoinColumn(name = "group_id") //-> The foreign key for Group entity
    )
    private Set<SocialGroup> groups = new HashSet<>();


    //Mục đích chính của nó là đảm bảo tính đồng nhất (consistency) trong mối quan hệ
    //hai chiều (bidirectional) của JPA/Hibernate.
    //This helps when saving profile aligned with user, it is also aware of its user
    public void setSocialProfile(SocialProfile profile) {
        profile.setUser(this);
        this.socialProfile = profile;
        }


}
