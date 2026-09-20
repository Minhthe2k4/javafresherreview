package com.ecommerce.sb_ecommerce.security.jwt;

import com.ecommerce.sb_ecommerce.security.services.UserDetailsImpl;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.util.WebUtils;

import javax.crypto.SecretKey;
import java.security.Key;
import java.util.Date;


@Component
public class JwtUtils {

    //To get the log
    private static final Logger logger = LoggerFactory.getLogger(JwtUtils.class);

    @Value("${spring.app.jwtExpirationTime}")
    private int jwtExpirationTime;

    @Value("${spring.app.jwtSecret}")
    private String jwtSecret;

    @Value("${spring.ecom.app.jwtCookieName}")
    private String jwtCookie;

    //Getting JWT From Header: Get the token from the header
    //Only thing to remember:
    // + Take the bearerToken from the request
    // + Cut the Bearer, just take the rest


    //This method helps to extract JWT token from the browser cookie using the jwtCookie(Cookie name)
    public String getJwtFromCookie(HttpServletRequest httpServletRequest) {
        Cookie cookie = WebUtils.getCookie(httpServletRequest, jwtCookie);

        if(cookie != null) {
            return cookie.getValue();
        }
        return null;
    }


    //Generating Token from Username
    //Steps: take username -> put in payload -> set time expiration -> sign with secret key
    public String generateJwtFromUsername(String username) {
        return Jwts.builder()
                .subject(username)
                .signWith(key())
                .issuedAt(new Date())
                .expiration(new Date(new Date().getTime() + jwtExpirationTime))
                .compact();
    }




    //  Generate Cookie from JWT
    public ResponseCookie generateCookieFromJWT(UserDetails userDetails) {
        String jwtToken = generateJwtFromUsername(userDetails.getUsername());

        ResponseCookie responseCookie = ResponseCookie.from(jwtCookie, jwtToken)
                .maxAge(24 * 60 * 60)
                .path("/api")
                .httpOnly(false)
                .build();

        return responseCookie;
    }


    //Clean cookie from JWT
    public ResponseCookie cleanCookieFromJwt() {
        ResponseCookie responseCookie = ResponseCookie.from(jwtCookie, null)
                .path("/api")
                .build();

        return responseCookie;
    }


    //Getting username from JWT Token
    //Step: open parser -> validate key -> analyze and check signed claim by token -> get payload -> get username
    public String getUsernameFromJwt(String jwt) {
        return Jwts.parser()
                .verifyWith((SecretKey) key())
                .build()
                .parseSignedClaims(jwt)
                .getPayload()
                .getSubject();
    }


    //Generating Signing key
    //=> hmac will turn it into a suitable key for jjwt to use
    public Key key() {
        return Keys.hmacShaKeyFor(
                Decoders.BASE64URL.decode(jwtSecret)
        );
    }

    //Validate JWT Token
    //Steps: parse info -> check with key() -> open that token
    public boolean validateJwt(String token) {
        try {
            System.out.println("Validate");
            Jwts.parser()
                    .verifyWith((SecretKey) key())
                    .build().parseSignedClaims(token);

            return true;

        } catch(MalformedJwtException e) {
            logger.error("MalformedJwtException: {}", e.getMessage());
        } catch (ExpiredJwtException e) {
            logger.error("ExpiredJwtException: {}", e.getMessage());
        } catch (UnsupportedJwtException e) {
            logger.error("UnsupportedJwtException: {}", e.getMessage());
        } catch (IllegalArgumentException e) {
            logger.error("IllegalArgumentException: {}", e.getMessage());
        }
        return false;
    }

}
