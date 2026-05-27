package com.tts.controller;

import com.tts.dto.TranscriptionResponse;
import com.tts.model.TranscriptionSource;
import com.tts.security.AppUserDetails;
import com.tts.service.TranscriptionService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/speech")
public class SpeechController {

    private final TranscriptionService transcriptionService;

    public SpeechController(TranscriptionService transcriptionService) {
        this.transcriptionService = transcriptionService;
    }

    @PostMapping("/upload")
    @ResponseStatus(HttpStatus.CREATED)
    public TranscriptionResponse upload(@RequestPart("file") MultipartFile file,
                                        @AuthenticationPrincipal AppUserDetails userDetails) {
        return transcriptionService.create(file, TranscriptionSource.UPLOAD, userDetails.getUser());
    }

    @PostMapping("/record")
    @ResponseStatus(HttpStatus.CREATED)
    public TranscriptionResponse record(@RequestPart("file") MultipartFile file,
                                        @AuthenticationPrincipal AppUserDetails userDetails) {
        return transcriptionService.create(file, TranscriptionSource.RECORDING, userDetails.getUser());
    }

    @GetMapping("/history")
    public List<TranscriptionResponse> history(@AuthenticationPrincipal AppUserDetails userDetails) {
        return transcriptionService.history(userDetails.getUser());
    }

    @GetMapping("/{id}")
    public TranscriptionResponse getById(@PathVariable Long id,
                                         @AuthenticationPrincipal AppUserDetails userDetails) {
        return transcriptionService.getById(id, userDetails.getUser());
    }
}
