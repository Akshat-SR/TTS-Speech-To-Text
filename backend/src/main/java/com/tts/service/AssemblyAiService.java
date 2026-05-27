package com.tts.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tts.config.AppProperties;
import com.tts.exception.AppException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Service
public class AssemblyAiService {

    private static final Logger log = LoggerFactory.getLogger(AssemblyAiService.class);

    private final RestClient restClient;
    private final AppProperties appProperties;

    public AssemblyAiService(RestClient restClient, AppProperties appProperties) {
        this.restClient = restClient;
        this.appProperties = appProperties;
    }

    public AssemblyAiResult transcribe(Path filePath) {
        String apiKey = appProperties.getAssemblyai().getApiKey();
        if (apiKey == null || apiKey.isBlank()) {
            throw new AppException(HttpStatus.SERVICE_UNAVAILABLE, "AssemblyAI API key is missing. Set ASSEMBLYAI_API_KEY in .env.");
        }

        byte[] audioBytes;
        try {
            audioBytes = Files.readAllBytes(filePath);
        } catch (IOException ex) {
            throw new AppException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to read saved audio file for transcription.");
        }

        UploadResponse uploadResponse;
        try {
            uploadResponse = restClient.post()
                .uri(appProperties.getAssemblyai().getBaseUrl() + "/v2/upload")
                .header(HttpHeaders.AUTHORIZATION, apiKey)
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(audioBytes)
                .retrieve()
                .body(UploadResponse.class);
        } catch (RestClientResponseException ex) {
            log.error("AssemblyAI upload failed with status {} and body {}", ex.getStatusCode(), ex.getResponseBodyAsString(), ex);
            throw new AppException(HttpStatus.BAD_GATEWAY, "AssemblyAI upload failed: " + safeMessage(ex.getResponseBodyAsString()));
        } catch (RestClientException ex) {
            log.error("AssemblyAI upload request failed", ex);
            throw new AppException(HttpStatus.BAD_GATEWAY, "Could not reach AssemblyAI upload endpoint.");
        }

        if (uploadResponse == null || uploadResponse.uploadUrl == null || uploadResponse.uploadUrl.isBlank()) {
            throw new AppException(HttpStatus.BAD_GATEWAY, "AssemblyAI upload failed.");
        }

        TranscriptCreateResponse createResponse;
        try {
            createResponse = restClient.post()
                .uri(appProperties.getAssemblyai().getBaseUrl() + "/v2/transcript")
                .header(HttpHeaders.AUTHORIZATION, apiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(new TranscriptCreateRequest(uploadResponse.uploadUrl, List.of("universal-3-pro", "universal-2")))
                .retrieve()
                .body(TranscriptCreateResponse.class);
        } catch (RestClientResponseException ex) {
            log.error("AssemblyAI transcript creation failed with status {} and body {}", ex.getStatusCode(), ex.getResponseBodyAsString(), ex);
            throw new AppException(HttpStatus.BAD_GATEWAY, "AssemblyAI transcript creation failed: " + safeMessage(ex.getResponseBodyAsString()));
        } catch (RestClientException ex) {
            log.error("AssemblyAI transcript creation request failed", ex);
            throw new AppException(HttpStatus.BAD_GATEWAY, "Could not reach AssemblyAI transcript endpoint.");
        }

        if (createResponse == null || createResponse.id == null || createResponse.id.isBlank()) {
            throw new AppException(HttpStatus.BAD_GATEWAY, "AssemblyAI transcript creation failed.");
        }

        for (int attempt = 0; attempt < appProperties.getAssemblyai().getMaxPolls(); attempt++) {
            TranscriptStatusResponse statusResponse;
            try {
                statusResponse = restClient.get()
                    .uri(appProperties.getAssemblyai().getBaseUrl() + "/v2/transcript/{id}", createResponse.id)
                    .header(HttpHeaders.AUTHORIZATION, apiKey)
                    .retrieve()
                    .body(TranscriptStatusResponse.class);
            } catch (RestClientResponseException ex) {
                log.error("AssemblyAI transcript polling failed with status {} and body {}", ex.getStatusCode(), ex.getResponseBodyAsString(), ex);
                throw new AppException(HttpStatus.BAD_GATEWAY, "AssemblyAI transcript polling failed: " + safeMessage(ex.getResponseBodyAsString()));
            } catch (RestClientException ex) {
                log.error("AssemblyAI transcript polling request failed", ex);
                throw new AppException(HttpStatus.BAD_GATEWAY, "Could not reach AssemblyAI transcript status endpoint.");
            }

            if (statusResponse == null) {
                throw new AppException(HttpStatus.BAD_GATEWAY, "AssemblyAI returned an empty transcript status.");
            }

            if ("completed".equalsIgnoreCase(statusResponse.status)) {
                return new AssemblyAiResult(createResponse.id, statusResponse.text);
            }

            if ("error".equalsIgnoreCase(statusResponse.status)) {
                throw new AppException(HttpStatus.BAD_GATEWAY,
                    statusResponse.error == null ? "AssemblyAI transcription failed." : statusResponse.error);
            }

            sleep(appProperties.getAssemblyai().getPollIntervalMs());
        }

        throw new AppException(HttpStatus.GATEWAY_TIMEOUT, "Transcription timed out while waiting for AssemblyAI.");
    }

    private String safeMessage(String message) {
        if (message == null || message.isBlank()) {
            return "No response body returned.";
        }
        return message.length() > 300 ? message.substring(0, 300) : message;
    }

    private void sleep(long intervalMs) {
        try {
            Thread.sleep(intervalMs);
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
            throw new AppException(HttpStatus.INTERNAL_SERVER_ERROR, "Transcription polling was interrupted.");
        }
    }

    public record AssemblyAiResult(String transcriptId, String text) {
    }

    private record TranscriptCreateRequest(String audio_url, List<String> speech_models) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private static class UploadResponse {
        @JsonProperty("upload_url")
        public String uploadUrl;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private static class TranscriptCreateResponse {
        public String id;
        public String status;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private static class TranscriptStatusResponse {
        public String id;
        public String status;
        public String text;
        public String error;
    }
}
