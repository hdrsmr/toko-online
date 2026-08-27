package com.kadal.tokoonline.service;

import com.kadal.tokoonline.dto.request.LoginRequest;
import com.kadal.tokoonline.dto.request.RegisterRequest;
import com.kadal.tokoonline.dto.response.AuthResponse;
import com.kadal.tokoonline.entity.User;
import com.kadal.tokoonline.exception.ResourceNotFoundException;
import com.kadal.tokoonline.repository.UserRepository;
import com.kadal.tokoonline.security.JwtService;
import com.kadal.tokoonline.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new IllegalArgumentException("Username sudah digunakan");
        }
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email sudah digunakan");
        }
        User user = User.builder()
                .username(request.username())
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .role("CUSTOMER")
                .build();
        user = userRepository.save(user);
        return generateToken(user);
    }

    public AuthResponse login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.username(), request.password()));
        } catch (AuthenticationException e) {
            throw new AuthenticationException("Username atau password salah") {
            };
        }
        User user = userRepository.findByUsername(request.username())
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));
        return generateToken(user);
    }

    private AuthResponse generateToken(User user) {
        UserDetailsImpl details = new UserDetailsImpl(user);
        String token = jwtService.generateToken(details);
        return new AuthResponse(token, user.getUsername(), user.getRole());
    }
}
