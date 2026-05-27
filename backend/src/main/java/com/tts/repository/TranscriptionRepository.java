package com.tts.repository;

import com.tts.model.Transcription;
import com.tts.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TranscriptionRepository extends JpaRepository<Transcription, Long> {
    List<Transcription> findAllByUserOrderByCreatedAtDesc(User user);
    Optional<Transcription> findByIdAndUser(Long id, User user);
}
