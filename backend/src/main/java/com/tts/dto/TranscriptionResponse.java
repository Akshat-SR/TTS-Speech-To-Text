package com.tts.dto;

import com.tts.model.TranscriptionSource;
import com.tts.model.TranscriptionStatus;

import java.time.Instant;

public record TranscriptionResponse(
    Long id,
    String fileName,
    String contentType,
    TranscriptionSource source,
    TranscriptionStatus status,
    String transcript,
    String errorMessage,
    Instant createdAt
) {
}
