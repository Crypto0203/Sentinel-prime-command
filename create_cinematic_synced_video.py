import cv2
import numpy as np
import os
import subprocess

# List of timeline scenes timed to the voiceover
SCENES = [
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step1_3d_globe_start_1787857232357.png",
        "duration": 9.0, # 0.0 - 9.0s
        "zoom_start": 1.0,
        "zoom_end": 1.06
    },
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step3_hormuz_tactical_card_1787857247960.png",
        "duration": 10.0, # 9.0 - 19.0s
        "zoom_start": 1.0,
        "zoom_end": 1.08
    },
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step4_taiwan_glide_1787857272681.png",
        "duration": 8.0, # 19.0 - 27.0s
        "zoom_start": 1.0,
        "zoom_end": 1.05
    },
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step7_2x2_grid_layout_1787857364934.png",
        "duration": 14.0, # 27.0 - 41.0s
        "zoom_start": 1.0,
        "zoom_end": 1.06
    },
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step10_forte12_focus_1787857481781.png",
        "duration": 13.0, # 41.0 - 54.0s
        "zoom_start": 1.0,
        "zoom_end": 1.08
    },
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step11_2d_tactical_map_1787857529110.png",
        "duration": 11.0, # 54.0 - 65.0s
        "zoom_start": 1.0,
        "zoom_end": 1.05
    },
    {
        "img": r"C:\Users\Suresh\.gemini\antigravity-ide\brain\bd79e845-c89e-4191-bd11-e4f9ca7f246f\step11_returned_3d_globe_1787857564386.png",
        "duration": 12.0, # 65.0 - 77.0s
        "zoom_start": 1.0,
        "zoom_end": 1.07
    }
]

FPS = 30
WIDTH = 1920
HEIGHT = 1080

temp_video = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\temp_visuals.mp4"
audio_file = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\suresh_cloned_mastered.wav"
final_output = r"C:\Users\Suresh\.gemini\antigravity-ide\scratch\sentinel_world_monitor\sentinel_prime_perfect_sync_promo.mp4"

fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out = cv2.VideoWriter(temp_video, fourcc, FPS, (WIDTH, HEIGHT))

print("Generating smooth cinematic transitions...")

for scene in SCENES:
    img_bgr = cv2.imread(scene["img"])
    if img_bgr is None:
        print(f"Warning: Could not read {scene['img']}")
        continue

    # Resize base image to fit target resolution
    img_bgr = cv2.resize(img_bgr, (WIDTH, HEIGHT), interpolation=cv2.INTER_CUBIC)
    total_frames = int(scene["duration"] * FPS)

    z_start = scene["zoom_start"]
    z_end = scene["zoom_end"]

    for i in range(total_frames):
        progress = i / total_frames
        # Smooth easeInOut curve
        ease = 0.5 * (1 - np.cos(progress * np.pi))
        current_zoom = z_start + (z_end - z_start) * ease

        # Center crop & zoom
        ch = int(HEIGHT / current_zoom)
        cw = int(WIDTH / current_zoom)
        y1 = (HEIGHT - ch) // 2
        x1 = (WIDTH - cw) // 2

        cropped = img_bgr[y1:y1+ch, x1:x1+cw]
        frame_out = cv2.resize(cropped, (WIDTH, HEIGHT), interpolation=cv2.INTER_LINEAR)

        # Apply subtle cross-fade on first/last 8 frames
        if i < 8 and scene != SCENES[0]:
            alpha = i / 8.0
            frame_out = cv2.addWeighted(frame_out, alpha, prev_frame, 1 - alpha, 0)

        out.write(frame_out)
        prev_frame = frame_out.copy()

out.release()
print("Video visual track rendered. Muxing with voiceover audio...")

# Final FFmpeg Mux with audio normalization
cmd = [
    "ffmpeg", "-y",
    "-i", temp_video,
    "-i", audio_file,
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18",
    "-c:a", "aac", "-b:a", "192k",
    "-shortest",
    final_output
]

subprocess.run(cmd, check=True)
print(f"FINAL CINEMATIC SYNCHRONIZED VIDEO CREATED: {final_output}")
