package org.example.securitydemo.jwt;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.swing.*;
import java.io.IOException;

//This extends is to make sure that this class should be executed once for every request
@Component
public class AuthTokenFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtils jwtUtils;

    //This class helps to query username from database through the method: loadByUsername()
    @Autowired
    private UserDetailsService userDetailsService;

    private static final Logger logger = LoggerFactory.getLogger(AuthTokenFilter.class);


    @Override
    protected void doFilterInternal(HttpServletRequest request //Represent the request
            , HttpServletResponse response //Represent the response
            ,FilterChain filterChain //The chain of filters by default in spring security
    ) throws ServletException, IOException
    {

        logger.debug("AuthTokenFilter called for URI {}", request.getRequestURI()); //getRequestURI(): not get domain name

        try {
            String jwtToken = parseJwt(request);

            if(jwtToken != null && jwtUtils.validateJwtToken(jwtToken)) {
                String username = jwtUtils.getUsernameFromJWTToken(jwtToken);
                UserDetails userDetails = userDetailsService.loadUserByUsername(username); //Load detailed info from database by using username

                //This is a step to create certificate -> to change from raw data to internal authentication object
                //Include 3 field: principal(userDetails), credential(often set null to ensure security), authorities: role(admin/user))
                //authorities object is controlling what all rules this user has
                //Used to create an authentication obj to add into spring security context
                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities()
                );


                //This step is important to attach the request details to the authentication object
                authentication.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request)
                );

                //Add authentication in Security Context
                SecurityContextHolder.getContext().setAuthentication(authentication);

                logger.debug("Roles from JWT: {}", userDetails.getAuthorities());
            }
        } catch (Exception e) {
                logger.error("Cannot set user authentication: {}", e.getMessage());
        }

        //Pass on the control of Spring Security. If not, it will never come to the controller to get data
        filterChain.doFilter(request, response);

    }

    private String parseJwt(HttpServletRequest request) {
        String jwt = jwtUtils.getJwtFromHeader(request);

        logger.debug("AuthTokenFilter.java: {}", jwt);

        return jwt;
    }
}
