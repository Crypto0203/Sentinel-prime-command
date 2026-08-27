import cv2
import numpy as np
import subprocess
import os

SCENES = [
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step1_3d_globe_start_1787857232357.png", 9.5),
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step3_hormuz_tactical_card_1787857247960.png", 10.0),
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step4_taiwan_glide_1787857272681.png", 8.5),
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step7_2x2_grid_layout_1787857364934.png", 14.5),
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step10_forte12_focus_1787857481781.png", 13.0),
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step11_2d_tactical_map_1787857529110.png", 10.5),
    (r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step11_returned_3d_globe_1787857564386.png", 11.5)
]

FPS = 25
WIDTH = 1920
HEIGHT = 1080

audio_file = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\suresh_voice_synced.mp3"
final_output = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\sentinel_prime_1080p_sync_promo.mp4"

# Start FFmpeg process with rawvideo pipe input
ffmpeg_cmd = [
    "ffmpeg", "-y",
    "-f", "rawvideo",
    "-vcodec", "rawvideo",
    "-s", f"{WIDTH}x{HEIGHT}",
    "-pix_fmt", "bgr24",
    "-r", str(FPS),
    "-i", "-",
    "-i", audio_file,
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-preset", "fast",
    "-crf", "18",
    "-c:a", "aac",
    "-b:a", "192k",
    "-shortest",
    final_output
]

proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE)

print("Piping cinematic frames to ffmpeg...")

for img_path, duration in SCENES:
    img = cv2.imread(img_path)
    if img is None:
        print(f"Warning: {img_path} missing")
        continue

    img = cv2.resize(img, (WIDTH, HEIGHT), interpolation=cv2.INTER_CUBIC)
    total_frames = int(duration * FPS)

    for i in range(total_frames):
        zoom = 1.0 + 0.06 * (i / total_frames)
        ch, cw = int(HEIGHT / zoom), int(WIDTH / zoom)
        y, x = (HEIGHT - ch) // 2, (WIDTH - cw) // 2
        crop = img[y:y+ch, x:x+cw]
        frame = cv2.resize(crop, (WIDTH, HEIGHT), interpolation=cv2.INTER_LINEAR)
        proc.stdin.write(frame.tobytes())

proc.stdin.close()
proc.wait()

print(f"SUCCESS: Video generated at {final_output}")
