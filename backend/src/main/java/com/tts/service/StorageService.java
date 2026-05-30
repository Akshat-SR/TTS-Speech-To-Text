package com.tts.service;

import com.tts.config.AppProperties;
import com.tts.exception.AppException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Set;
import java.util.UUID;

@Service
public class StorageService {

    private static final Set<String> SUPPORTED_TYPES = Set.of(
        "audio/mpeg",
        "audio/mp3",
        "audio/wav",
        "audio/x-wav",
        "audio/webm",
        "audio/mp4",
        "audio/x-m4a",
        "audio/ogg",
        "video/mp4"
    );

    private final Path storageRoot;

    public StorageService(AppProperties appProperties) {
        this.storageRoot = Path.of(appProperties.getStorageDir()).toAbsolutePath().normalize();
        try {
            Files.createDirectories(storageRoot);
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to create storage directory.", ex);
        }
    }

    public StoredFile store(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Audio file is required.");
        }

        String contentType = file.getContentType() == null ? "application/octet-stream" : file.getContentType();
        String normalizedContentType = normalizeContentType(contentType);
        if (!SUPPORTED_TYPES.contains(normalizedContentType)) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Unsupported audio format: " + contentType);
        }

        String originalName = file.getOriginalFilename() == null ? "audio" : file.getOriginalFilename();
        String extension = extractExtension(originalName);
        String storedName = UUID.randomUUID() + extension;
        Path destination = storageRoot.resolve(storedName);

        try (InputStream inputStream = file.getInputStream()) {
            Files.copy(inputStream, destination, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException ex) {
            throw new AppException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to store uploaded file.");
        }

        return new StoredFile(originalName, normalizedContentType, destination);
    }

    private String normalizeContentType(String contentType) {
        int separatorIndex = contentType.indexOf(';');
        if (separatorIndex < 0) {
            return contentType.trim().toLowerCase();
        }
        return contentType.substring(0, separatorIndex).trim().toLowerCase();
    }

    private String extractExtension(String fileName) {
        int lastDot = fileName.lastIndexOf('.');
        return lastDot >= 0 ? fileName.substring(lastDot) : "";
    }

    public record StoredFile(String originalName, String contentType, Path path) {
    }
}
