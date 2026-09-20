package com.ecommerce.sb_ecommerce.controller;


import com.ecommerce.sb_ecommerce.model.AppRole;
import com.ecommerce.sb_ecommerce.model.Role;
import com.ecommerce.sb_ecommerce.model.User;
import com.ecommerce.sb_ecommerce.repository.RoleRepository;
import com.ecommerce.sb_ecommerce.repository.UserRepository;
import com.ecommerce.sb_ecommerce.security.jwt.JwtUtils;
import com.ecommerce.sb_ecommerce.security.request.LoginRequest;
import com.ecommerce.sb_ecommerce.security.request.SignupRequest;
import com.ecommerce.sb_ecommerce.security.response.LoginResponse;
import com.ecommerce.sb_ecommerce.security.response.MessageResponse;
import com.ecommerce.sb_ecommerce.security.services.UserDetailsImpl;
import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;





























    @Autowired
    private PasswordEncoder passwordEncoder;


    @PostMapping("/signin")
    public ResponseEntity<?> authenticate(@RequestBody LoginRequest loginRequest) {
        Authentication authentication;

        try {
            authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));
        } catch (Exception e) {
            final Map<String, Object> exception = new HashMap<>();
            exception.put("Message", "Bad credentials");
            exception.put("Status", false);
            return new ResponseEntity<>(exception, HttpStatus.NOT_FOUND);
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        System.out.println(userDetails);

        ResponseCookie responseCookie = jwtUtils.generateCookieFromJWT(userDetails);

        List<String> roles = userDetails.getAuthorities().stream()
                .map(role -> role.getAuthority())
                .toList();

        LoginResponse loginResponse = new LoginResponse(userDetails.getId(), jwtUtils.generateJwtFromUsername(userDetails.getUsername()), userDetails.getUsername(),roles);

        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, responseCookie.toString()).body(loginResponse);
    }

    @PostMapping("/signup")
    public ResponseEntity<?> createAccount(@RequestBody SignupRequest signupRequest) {
        if(userRepository.existsByUserName(signupRequest.getUsername())) {
            return new ResponseEntity<>("Username existed", HttpStatus.BAD_REQUEST);
        }

        if(userRepository.existsByEmail(signupRequest.getEmail())) {
            return new ResponseEntity<>("Email existed", HttpStatus.BAD_REQUEST);
        }

        Set<String> signupRole = signupRequest.getRole();

        Set<Role> roles = new HashSet<>();

        if(signupRole == null) {
            Role userRole = roleRepository.findByRoleName(AppRole.ROLE_USER)
                    .orElseThrow(() -> new RuntimeException("Role not found"));
            roles.add(userRole);
        } else {
            signupRole.forEach(role -> {
                switch(role) {
                    case "admin":
                        Role adminRole = roleRepository.findByRoleName(AppRole.ROLE_ADMIN)
                                .orElseThrow(() -> new RuntimeException("Role not found"));
                        roles.add(adminRole);
                        break;

                    case "seller":
                        Role sellerRole = roleRepository.findByRoleName(AppRole.ROLE_SELLER)
                                .orElseThrow(() -> new RuntimeException("Role not found"));
                        roles.add(sellerRole);
                        break;

                    default:
                        Role userRole = roleRepository.findByRoleName(AppRole.ROLE_USER)
                                .orElseThrow(() -> new RuntimeException("Role not found"));
                        roles.add(userRole);
                        break;
                }
            });

            User user = new User(
                    signupRequest.getUsername(),
                    signupRequest.getEmail(),
                    passwordEncoder.encode(signupRequest.getPassword())
            );
            user.setRoles(roles);

            userRepository.save(user);

        }
        return new ResponseEntity<>("Registered successfully", HttpStatus.CREATED);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        ResponseCookie responseCookie = jwtUtils.cleanCookieFromJwt();
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, responseCookie.toString()).body(new MessageResponse("Logout successfully"));

    }

    @GetMapping("/username")
    public String currentUsername(Authentication authentication) {
        if(authentication != null) {
            //Tự động gọi  SecurityContextHolder.getContext().getAuthentication();
            return authentication.getName();
        } else {
            return "";
        }
    }

    @GetMapping("/userdetails")
    public ResponseEntity<?> getUserDetails(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        System.out.println(userDetails);

        List<String> roles = userDetails.getAuthorities().stream()
                .map(authority -> authority.getAuthority())
                .collect(Collectors.toList());

        LoginResponse loginResponse = new LoginResponse(userDetails.getId(), "", userDetails.getUsername(), roles);

        return new ResponseEntity<>(loginResponse, HttpStatus.OK);
    }

}
