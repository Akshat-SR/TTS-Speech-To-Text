# TTS Backend

Spring Boot backend for the `TTS` speech-to-text application.

## What is implemented

- JWT authentication
- Register and login APIs
- Audio upload and microphone recording ingestion APIs
- AssemblyAI transcription integration
- Local file storage
- Transcription history per user
- PostgreSQL database by default through `.env` values

## Run locally

1. Create a PostgreSQL database named `tts`.
2. Add your AssemblyAI key in [`.env`](./.env).
3. Update the PostgreSQL credentials in `.env` if your local values differ.
4. From `E:\TTS\backend`, run:

```powershell
mvn spring-boot:run
```

The app starts on `http://localhost:8080`.

## Default endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/speech/upload`
- `POST /api/speech/record`
- `GET /api/speech/history`
- `GET /api/speech/{id}`

## Notes

- `upload` and `record` both accept multipart `file`; the frontend can decide whether the audio came from disk or from a browser microphone recording.
- The current backend waits for the hosted transcription to finish before returning the created transcription response.
- PostgreSQL is the default database now.
- If you want MySQL later, the app structure supports it with the MySQL JDBC dependency plus matching `DB_URL` and `DB_DRIVER`.
