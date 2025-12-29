package com.example.placement.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value; // Import @Value
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.Date;
import java.nio.charset.StandardCharsets; // Import StandardCharsets
import jakarta.annotation.PostConstruct; // Import PostConstruct

@Component
public class JwtUtil {
    
    @Value("${jwt.secret}") // 1. Inject the secret from application.properties
    private String secret;

    private Key key; // 2. Create a Key field

    @PostConstruct // 3. Initialize the key AFTER the secret is injected
    public void init() {
        // 4. Create a stable, reusable key from your secret string
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }
    
    // ❌ THIS IS THE BUGGY LINE. DELETE IT:
    // private final Key key = Keys.secretKeyFor(SignatureAlgorithm.HS256); 

    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 1 day
                .signWith(key) // This now uses the stable key
                .compact();
    }

    public String extractUsername(String token) {
        return Jwts.parserBuilder().setSigningKey(key).build() // This also uses the stable key
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }
}