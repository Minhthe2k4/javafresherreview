package com.example.educraft.security.service;

import com.example.educraft.exception.ResourceNotFoundException;
import com.example.educraft.model.User;
import com.example.educraft.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;


    @Override
    @Transactional// <- Đảm bảo Session tồn tại xuyên suốt quá trình load user và roles liên quan
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUserName(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Username", username));

        return UserDetailsImpl.build(user);
    }
}
