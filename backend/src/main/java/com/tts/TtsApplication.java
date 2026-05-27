package com.tts;

import com.tts.config.DotenvLoader;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TtsApplication {

    public static void main(String[] args) {
        DotenvLoader.load();
        SpringApplication.run(TtsApplication.class, args);
    }
}
