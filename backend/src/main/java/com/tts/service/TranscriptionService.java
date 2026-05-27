package com.tts.service;

import com.tts.dto.TranscriptionResponse;
import com.tts.exception.AppException;
import com.tts.model.Transcription;
import com.tts.model.TranscriptionSource;
import com.tts.model.TranscriptionStatus;
import com.tts.model.User;
import com.tts.repository.TranscriptionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
public class TranscriptionService {

    private final TranscriptionRepository transcriptionRepository;
    private final StorageService storageService;
    private final AssemblyAiService assemblyAiService;

    public TranscriptionService(TranscriptionRepository transcriptionRepository,
                                StorageService storageService,
                                AssemblyAiService assemblyAiService) {
        this.transcriptionRepository = transcriptionRepository;
        this.storageService = storageService;
        this.assemblyAiService = assemblyAiService;
    }

    @Transactional
    public TranscriptionResponse create(MultipartFile file, TranscriptionSource source, User user) {
        StorageService.StoredFile storedFile = storageService.store(file);

        Transcription transcription = new Transcription();
        transcription.setUser(user);
        transcription.setFileName(storedFile.originalName());
        transcription.setStoredFilePath(storedFile.path().toString());
        transcription.setContentType(storedFile.contentType());
        transcription.setSource(source);
        transcription.setStatus(TranscriptionStatus.PROCESSING);
        transcriptionRepository.save(transcription);

        try {
            AssemblyAiService.AssemblyAiResult result = assemblyAiService.transcribe(storedFile.path());
            transcription.setExternalTranscriptId(result.transcriptId());
            transcription.setTranscript(result.text());
            transcription.setStatus(TranscriptionStatus.COMPLETED);
        } catch (AppException ex) {
            transcription.setStatus(TranscriptionStatus.FAILED);
            transcription.setErrorMessage(ex.getMessage());
            transcriptionRepository.save(transcription);
            throw ex;
        }

        return toResponse(transcriptionRepository.save(transcription));
    }

    @Transactional(readOnly = true)
    public List<TranscriptionResponse> history(User user) {
        return transcriptionRepository.findAllByUserOrderByCreatedAtDesc(user)
            .stream()
            .map(this::toResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public TranscriptionResponse getById(Long id, User user) {
        Transcription transcription = transcriptionRepository.findByIdAndUser(id, user)
            .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Transcription not found."));
        return toResponse(transcription);
    }

    private TranscriptionResponse toResponse(Transcription transcription) {
        return new TranscriptionResponse(
            transcription.getId(),
            transcription.getFileName(),
            transcription.getContentType(),
            transcription.getSource(),
            transcription.getStatus(),
            transcription.getTranscript(),
            transcription.getErrorMessage(),
            transcription.getCreatedAt()
        );
    }
}
