package org.example.socialmediaplatform.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class SocialPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id") //used to define the foreign key for the entity when you are defining the relationship
    @JsonIgnore //Use this annotation in order to avoid circular reference and get rid of infinate nesting of objects when having to deal with a bidirectional relationship -> can cause the 500 error
    // Need to put it in the other side
    //For example, when accessing api/user -> if we put that annotation into post,... of User identity, it will hide them in the JSON format -> so we have to access the other class containing user
    //and put that annotation into them
    private SocialUser socialUser;

    //InverseJoinColumn defines the foreign key for the other entity that you are defining the relationship


}
