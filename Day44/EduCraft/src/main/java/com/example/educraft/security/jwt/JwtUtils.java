package com.example.educraft.security.jwt;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.util.WebUtils;

import javax.crypto.SecretKey;
import java.security.Key;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.Date;

@Component
public class JwtUtils {

    private static final Logger logger = LoggerFactory.getLogger(JwtUtils.class);

    @Value("${spring.project.jwtExpirationTime}")
    private Integer jwtExpirationTime;

    @Value("${spring.project.jwtSecret}")
    private String jwtSecret;

    @Value("${spring.project.jwtCookie}")
    private String jwtCookie;



    public String getJwtFromHeader(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");

        if(bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }


    public String getJwtFromCookie(HttpServletRequest request) {
        Cookie cookie = WebUtils.getCookie(request, jwtCookie);

        if(cookie != null) {
            return cookie.getValue();
        }

        return null;
    }


    public ResponseCookie generateCookieFromJwt(UserDetails userDetails) {
        String jwt = generateJwtFromUsername(userDetails.getUsername());

        ResponseCookie responseCookie = ResponseCookie.from(jwtCookie, jwt)
                .path("/api")
                .maxAge(24 * 60 *60)
                .httpOnly(false)
                .build();

        return responseCookie;
    }

    //xac thuc jwtSecret -> build -> parse token -> getPayload -> getUsername
    public String getUsernameFromToken(String token) {
        return Jwts.parser()
                .verifyWith((SecretKey) key())
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }


    //getUsername -> issue -> expire -> sign with -> compact
    public String generateJwtFromUsername(String username) {
        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date())
                .expiration(new Date(new Date().getTime() + jwtExpirationTime))
                .signWith(key())
                .compact();

    }

    public Key key() {
        return Keys.hmacShaKeyFor(
                Decoders.BASE64.decode(jwtSecret)
        );
    }


    public ResponseCookie clearCookie() {
        ResponseCookie responseCookie = ResponseCookie.from(jwtCookie, "")
                .path("/api")
                .build();
        return responseCookie;
    }


    public boolean validationJwt(String token) {
        try {
            Jwts.parser()
                    .verifyWith((SecretKey) key())
                    .build()
                    .parseSignedClaims(token);
            return true;

        } catch (Exception e) {
            logger.error("Exception: {}", e.getMessage());
        }
        return false;
    }


}
