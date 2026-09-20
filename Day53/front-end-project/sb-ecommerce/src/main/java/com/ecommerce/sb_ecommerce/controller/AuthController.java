package com.ecommerce.sb_ecommerce.controller;

import com.ecommerce.sb_ecommerce.model.AppRole;
import com.ecommerce.sb_ecommerce.model.Role;
import com.ecommerce.sb_ecommerce.model.User;
import com.ecommerce.sb_ecommerce.security.request.SignupRequest;
import com.ecommerce.sb_ecommerce.security.response.MessageResponse;
import com.ecommerce.sb_ecommerce.security.response.SignupResponse;
import com.ecommerce.sb_ecommerce.repository.RoleRepository;
import com.ecommerce.sb_ecommerce.repository.UserRepository;
import com.ecommerce.sb_ecommerce.security.jwt.JwtUtils;
import com.ecommerce.sb_ecommerce.security.request.LoginRequest;
import com.ecommerce.sb_ecommerce.security.response.LoginResponse;
import com.ecommerce.sb_ecommerce.security.services.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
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
    private PasswordEncoder passwordEncoder;

    @Autowired
    private RoleRepository roleRepository;


    @PostMapping("/signin")
    public ResponseEntity<?> authenticate(@Valid @RequestBody LoginRequest loginRequest) {
        //Authentication is considered as the in/out card of the building
        Authentication authentication;

        //AuthenticationManager có một nhiệm vụ duy nhất: "Tiếp nhận một đối tượng xác thực (chưa được xác thực)
        // và trả về một đối tượng xác thực (đã được xác thực hoặc ném ra lỗi nếu sai)."
        //Thuong dung cho form login
        try {
            authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getUsername(),
                    loginRequest.getPassword()));
        } catch (AuthenticationException e) {
            Map<String, Object> map = new HashMap<>();
            map.put("message", "Bad credentials");
            map.put("status", false);
            return new ResponseEntity<>(map, HttpStatus.NOT_FOUND);
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);

        //Get detailed info from authentication
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        ResponseCookie jwtCookie = jwtUtils.generateCookieFromJwt(userDetails);

        List<String> roles = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .toList();

//        LoginResponse loginResponse = new LoginResponse(userDetails.getId(), jwtToken, userDetails.getUsername(), roles);

        //We will pass Cookie to the frontend/browser
        LoginResponse loginResponse = new LoginResponse(userDetails.getId(), jwtCookie.toString(), userDetails.getUsername(), roles);

//        return new ResponseEntity<>(loginResponse, HttpStatus.OK);
        //set cookie in the browser
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, jwtCookie.toString()).body(loginResponse);
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signupRequest) {

        if(userRepository.existsByUserName(signupRequest.getUsername())) {
            return new ResponseEntity<>(new SignupResponse("Error: Username is already taken"), HttpStatus.BAD_REQUEST);
        }

        if(userRepository.existsByEmail(signupRequest.getEmail())) {
            return new ResponseEntity<>(new SignupResponse("Error: Email is already taken"), HttpStatus.BAD_REQUEST);
        }

        //Get roles from signup request
        Set<String> strRoles = signupRequest.getRole();

        //Role for a user
        Set<Role> roles = new HashSet<>();

        if(strRoles == null) {
            Role userRole = roleRepository.findByRoleName(AppRole.ROLE_USER)
                    .orElseThrow(() -> new RuntimeException("Error: Role is not found"));

            roles.add(userRole);
        } else {
            strRoles.forEach(role -> {
                switch(role) {
                    case "admin":
                        Role adminRole = roleRepository.findByRoleName(AppRole.ROLE_ADMIN)
                                .orElseThrow(() -> new RuntimeException("Error: Role is not found"));
                        roles.add(adminRole);
                        break;
                    case "seller":
                        Role sellerRole = roleRepository.findByRoleName(AppRole.ROLE_SELLER)
                                .orElseThrow(() -> new RuntimeException("Error: Role is not found"));
                        roles.add(sellerRole);
                        break;
                    default:
                        Role userRole = roleRepository.findByRoleName(AppRole.ROLE_USER)
                                .orElseThrow(() -> new RuntimeException("Error: Role is not found"));
                        roles.add(userRole);
                }
            });

        }

        //Create a user
        User user = new User();
        user.setUserName(signupRequest.getUsername());
        user.setEmail(signupRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signupRequest.getPassword()));
        user.setRoles(roles);

        userRepository.save(user);

        return new ResponseEntity<>(new SignupResponse("User registered successfully"), HttpStatus.OK);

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

        LoginResponse loginResponse = new LoginResponse(userDetails.getId(), jwtUtils.generateTokenFromUsername(authentication.getName()), userDetails.getUsername(), roles);

        return new ResponseEntity<>(loginResponse, HttpStatus.OK);
    }


    //Implement sign out by clearing the value of cookie
    @PostMapping("/signout")
    public ResponseEntity<?> signoutUser() {
        ResponseCookie responseCookie = jwtUtils.cleanCookieFromJwt();

        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, responseCookie.toString())
                .body(new MessageResponse("You have been signed out!"));
    }
}
