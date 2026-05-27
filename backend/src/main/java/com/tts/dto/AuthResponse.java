package com.tts.dto;

public record AuthResponse(
    String token,
    UserResponse user
) {
}
