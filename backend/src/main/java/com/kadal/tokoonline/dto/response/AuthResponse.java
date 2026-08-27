package com.kadal.tokoonline.dto.response;

public record AuthResponse(
        String token,
        String username,
        String role
) {}
