from PIL import Image, ImageSequence
import subprocess
import os

webp_path = r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\sentinel_synced_perfect_video_1787857212132.webp"
audio_path = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\suresh_cloned_mastered.wav"
output_mp4 = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\sentinel_prime_perfect_sync_promo.mp4"

print("Reading WebP frames...")
im = Image.open(webp_path)
frames = []
durations = []
for frame in ImageSequence.Iterator(im):
    frames.append(frame.copy().convert("RGB"))
    durations.append(frame.info.get("duration", 100))

print(f"Extracted {len(frames)} frames. Total duration: {sum(durations)/1000.0}s")

# Write to temp mp4 via ffmpeg pipe
fps = len(frames) / (sum(durations) / 1000.0)
print(f"Calculated FPS: {fps:.2f}")

# Save frames to temp folder and stitch with ffmpeg
temp_dir = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\temp_frames"
os.makedirs(temp_dir, exist_ok=True)

for i, f in enumerate(frames):
    f.save(os.path.join(temp_dir, f"frame_{i:05d}.jpg"), quality=95)

print("Frames saved. Running ffmpeg...")
cmd = [
    "ffmpeg", "-y",
    "-framerate", f"{fps:.2f}",
    "-i", os.path.join(temp_dir, "frame_%05d.jpg"),
    "-i", audio_path,
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18",
    "-c:a", "aac", "-b:a", "192k",
    "-shortest",
    output_mp4
]

subprocess.run(cmd, check=True)
print(f"Successfully generated: {output_mp4}")
