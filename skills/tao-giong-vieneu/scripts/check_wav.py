import sys
import wave

with wave.open(sys.argv[1], "rb") as wav:
    rate, frames = wav.getframerate(), wav.getnframes()
    if rate != 48_000 or frames <= 4_800:
        raise SystemExit("Expected a WAV at 48 kHz and longer than 0.1s")
    audio = wav.readframes(frames)
    if len(audio) != frames * wav.getsampwidth() * wav.getnchannels() or not any(audio):
        raise SystemExit("WAV is truncated or has no audio signal")
    print(f"WAV verified: {frames / rate:.2f}s at {rate} Hz")
