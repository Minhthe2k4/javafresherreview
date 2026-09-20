package org.example.socialmediaplatform.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class SocialProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String description;

    //In a @OneToOne bidirectional relationship, we must designate one side as the "owner"(the side holding the foreign key)
    //And the other as the "inverse" side(using mappedBy)
    @OneToOne
    //Have a better control on how the foreign key is being managed
    //Create a clearer foreign key name for profile entity
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private SocialUser user;


    public void setSocialUser(SocialUser socialUser) {
        this.user = socialUser;
        if (user.getSocialProfile() != this) {
            user.setSocialProfile(this);
        }
    }
}
