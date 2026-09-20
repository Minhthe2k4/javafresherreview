package org.example.securitydemo;

import org.example.securitydemo.jwt.AuthEntryPointJwt;
import org.example.securitydemo.jwt.AuthTokenFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.provisioning.UserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import javax.sql.DataSource;

@Configuration //This class provide config to application context
@EnableWebSecurity //It is used to specify that there is a security function enabled here
@EnableMethodSecurity //This thing will help to implement security-related annotations set in the controller sector
public class SecurityConfig {

    @Autowired
    DataSource dataSource;

    @Autowired
    private AuthEntryPointJwt unauthorizedHander;


    @Bean
    protected AuthTokenFilter authenticationJwtTokenFilter() {
        return new AuthTokenFilter();
    }

    @Bean
    SecurityFilterChain defaultSecurityFilterChain(HttpSecurity http) throws Exception {
        http.authorizeHttpRequests((requests)
                -> requests.requestMatchers("/h2-console/**").permitAll() //Allow the web to access without authentication
                .requestMatchers("/signin").permitAll()
                .anyRequest().authenticated());

        //CSRF (viết tắt của Cross-Site Request Forgery - Giả mạo yêu cầu từ trang web khác) là một kỹ thuật tấn công mà kẻ
        // xấu lừa trình duyệt của người dùng thực hiện một hành động không mong muốn trên một ứng dụng web mà người dùng đó
        // đang đăng nhập.

        //Tuy nhiên, việc sử dụng CSRF trong trường hợp này để phòng chống CRSF
        // Cụ thể nó sẽ giúp xác định tính hợp lệ của yêu cầu và ngăn chặn hành động trái phép

        // 1. Tắt CSRF hoàn toàn vì đây là ứng dụng stateless sử dụng JWT
        // (Nếu chỉ tắt cho h2-console thì các request POST khác như /signin sẽ bị chặn)
        http.csrf(csrf -> csrf.disable());


        //Give errors when there are any revelent errors related to security
        http.exceptionHandling(exception -> {
                    exception.authenticationEntryPoint(unauthorizedHander);
                }
        );


        // Spring Security luôn chặn thể <iframe/> theo cơ chế chặn chủ động (X-Frame-Options & CSP>
        // Do đó phải cho phép nhúng frame (để h2-console hiển thị được)
        http.headers(headers ->
                headers.frameOptions(frameOptions ->
                        frameOptions.sameOrigin()));


        //Used to implement authenticationJwtTokenFilter(). This ensures that it can pass the UsernamePasswordAuthenticationFilter class(Traditional checking format)
        http.addFilterBefore(authenticationJwtTokenFilter(), UsernamePasswordAuthenticationFilter.class);


        http.authenticationProvider(daoAuthenticationProvider());


        http.sessionManagement(session
                -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)); //It helps not to save session or cookies -> cannot see the cookie part when pressing F12

        //http.formLogin(Customizer.withDefaults()); //We don't want to create form login, so do not enable it
        //http.httpBasic(Customizer.withDefaults());
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }


    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) {
        return authenticationConfiguration.getAuthenticationManager();
    }


    @Bean
    public UserDetailsService userDetailsService(DataSource dataSource) {
        return new JdbcUserDetailsManager(dataSource);
    }


    @Bean
    public DaoAuthenticationProvider daoAuthenticationProvider() {
        DaoAuthenticationProvider daoAuthenticationProvider = new DaoAuthenticationProvider(userDetailsService(dataSource));
        daoAuthenticationProvider.setPasswordEncoder(passwordEncoder());
        return daoAuthenticationProvider;
    }

    @Bean
    public CommandLineRunner initData(UserDetailsService userDetailsService, PasswordEncoder passwordEncoder) {
        return args -> {
            JdbcUserDetailsManager manager = (JdbcUserDetailsManager) userDetailsService;

            // Kiểm tra xem user đã tồn tại chưa để tránh lỗi trùng lặp
            if (!manager.userExists("user1")) {
                UserDetails user1 = User.withUsername("user1")
                        .password(passwordEncoder.encode("password1"))
                        .roles("USER")
                        .build();
                manager.createUser(user1);
            }

            if (!manager.userExists("admin")) {
                UserDetails admin = User.withUsername("admin")
                        .password(passwordEncoder.encode("adminPass"))
                        .roles("ADMIN")
                        .build();
                manager.createUser(admin);
            }
        };
    }
}