package org.example.securitydemo.jwt;

import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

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

    //Getting JWT From Header: Get the token from the header
    //Only thing to remember:
    // + Take the bearerToken from the request
    // + Cut the Bearer, just take the rest
    public String getJwtFromHeader(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        logger.debug("Authorization header: {}", bearerToken);
        if(bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7); //Remove Bearer Prefix
        }
        return null;
    }

    //Generating Token from Username
    //Steps: take username -> put in payload -> set time expiration -> sign with secret key
    public String generateTokenFromUsername(UserDetails userDetails) {
        String username = userDetails.getUsername();
        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date())
                .expiration(new Date((new Date().getTime() + jwtExpirationTime)))
                .signWith(key())
                .compact();
    }

    //Getting username from JWT Token
    //Step: open parser -> validate key -> analyze and check signed claim by token -> get payload -> get username
    public String getUsernameFromJWTToken(String token) {
        return Jwts.parser()//Start to analyze the parse(cu phap)
                .verifyWith((SecretKey) key())
                .build().parseSignedClaims(token)//Claims mean the data inside
                .getPayload() //get actual content from the payload
                .getSubject(); //Get the username from the payload
    }

    //Generating Signing key
    //=> hmac will turn it into a suitable key for jjwt to use
    public Key key() {
        return Keys.hmacShaKeyFor(
                Decoders.BASE64.decode(jwtSecret)
        );
    }

    //Validate JWT Token
    //Steps: parse info -> check with key() -> open that token
    public boolean validateJwtToken(String authToken) {
        try {
            System.out.println("Validate");
            Jwts.parser()
                    .verifyWith((SecretKey) key())
                    .build()
                    .parseSignedClaims(authToken);

            return true;
        } catch (MalformedJwtException e) {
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
