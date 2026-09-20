package org.example.contactmanagement.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

import javax.sql.DataSource;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    SecurityFilterChain defaultSecurityFilterChain(HttpSecurity http) {
        http.authorizeHttpRequests((request) -> {
            request.requestMatchers("/contacts/public/**").permitAll();
            //When we use this method, we don't need to set PreAuthorize at all anymore.
            request.requestMatchers(HttpMethod.GET, "/contacts").hasAnyRole("USER", "ADMIN")
                    .requestMatchers(HttpMethod.POST, "/contacts").hasAnyRole("ADMIN")
                    .requestMatchers(HttpMethod.DELETE, "/contacts/**").hasAnyRole("ADMIN");
            request.anyRequest().authenticated();
        });

        http.httpBasic(Customizer.withDefaults());

        http.csrf(csrf -> csrf.disable());

        return http.build();
    }

    @Bean
    public UserDetailsService userDetailsService() {
//    public InMemoryUserDetailsManager createUser() { //This way is also acceptable

        UserDetails admin = User.withUsername("admin")
                .password(passwordEncoder().encode("admin123"))
                .roles("ADMIN")
                .build();

        UserDetails user = User.withUsername("user")
                .password(passwordEncoder().encode("user123"))
                .roles("USER")
                .build();


        return new InMemoryUserDetailsManager(admin, user);
    }

    @Bean //Can bean vi day la thu vien ngoai, can luu nao vao application context
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
