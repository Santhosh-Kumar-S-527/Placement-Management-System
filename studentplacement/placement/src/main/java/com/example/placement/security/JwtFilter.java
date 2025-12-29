package com.example.placement.security;

import com.example.placement.service.UserService; // Import UserService
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired; // Import Autowired
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails; // Import UserDetails
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
// Remove java.util.Collections and org.springframework.security.core.userdetails.User

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired // Inject UserService
    private UserService userService;

    private final JwtUtil jwtUtil;

    public JwtFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            try {
                String username = jwtUtil.extractUsername(token); // username is email

                if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                    
                    // --- THIS IS THE CRITICAL FIX ---
                    // Load real user details from the database
                    UserDetails userDetails = this.userService.loadUserByUsername(username);
                    
                    // Create an authentication token using the real user details
                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities() // Use the user's actual roles
                            );
                    // --- END OF FIX ---

                    authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }

            } catch (Exception e) {
                System.out.println("JWT Filter error: " + e.getMessage());
            }
        }

        filterChain.doFilter(request, response);
    }
}