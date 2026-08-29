import os
import math
import numpy as np
from PIL import Image, ImageDraw
import cv2

PROJECT1_DIR = r"c:\folder\ppts-website\public\projects-nx\project1"
PROJECT2_DIR = r"c:\folder\ppts-website\public\projects-nx\project2"

os.makedirs(PROJECT1_DIR, exist_ok=True)
os.makedirs(PROJECT2_DIR, exist_ok=True)

# Helper function to create stylish futuristic UI image background
def create_cyber_canvas(width=1200, height=800, title="", subtitle="", tag="NEXTRONIX // ROBOTICS & IoT"):
    img = Image.new("RGB", (width, height), color=(10, 9, 18))
    draw = ImageDraw.Draw(img)
    
    # Draw background grid
    for x in range(0, width, 40):
        draw.line([(x, 0), (x, height)], fill=(25, 20, 45), width=1)
    for y in range(0, height, 40):
        draw.line([(0, y), (width, y)], fill=(25, 20, 45), width=1)
        
    # Draw border accent frame
    draw.rectangle([(20, 20), (width - 20, height - 20)], outline=(124, 58, 237), width=3)
    draw.rectangle([(24, 24), (width - 24, height - 24)], outline=(167, 139, 250), width=1)
    
    # Header sticker
    draw.rectangle([(40, 40), (450, 80)], fill=(26, 23, 41), outline=(124, 58, 237), width=2)
    draw.text((55, 52), tag, fill=(196, 181, 253))
    
    # Title
    draw.text((40, 100), title, fill=(245, 243, 255))
    draw.text((40, 135), subtitle, fill=(156, 148, 184))
    
    return img, draw

# --- GENERATE PROJECT 1 IMAGES ---
# 1. Cover Image: LED Sequence Controller
img1, draw1 = create_cyber_canvas(1200, 800, "ARDUINO LED SEQUENCE & PATTERN CONTROLLER", "Digital GPIO Logic • Sequential Animated Lighting", "PROJECT 01 // NEXTRONIX")

# Draw Breadboard representation
draw1.rectangle([(150, 200), (1050, 650)], fill=(20, 18, 35), outline=(124, 58, 237), width=3)
draw1.text((170, 220), "BREADBOARD CIRCUIT MATRIX", fill=(167, 139, 250))

# Draw Arduino board box
draw1.rectangle([(200, 280), (450, 580)], fill=(16, 80, 140), outline=(0, 200, 255), width=3)
draw1.text((220, 300), "ARDUINO UNO R3", fill=(255, 255, 255))
draw1.text((220, 330), "ATmega328P MCU", fill=(180, 230, 255))
draw1.rectangle([(220, 380), (320, 520)], fill=(40, 40, 40), outline=(200, 200, 200))
draw1.text((230, 440), "MICROCHIP", fill=(200, 200, 200))

# Draw LEDs array
colors = [(255, 60, 60), (255, 180, 0), (60, 255, 100), (0, 200, 255), (180, 100, 255), (255, 100, 200)]
for i, col in enumerate(colors):
    cx = 550 + i * 80
    cy = 400
    # Wiring lines from Arduino to LEDs
    draw1.line([(350, 320 + i * 40), (cx, 480), (cx, cy + 30)], fill=col, width=3)
    # Resistors
    draw1.rectangle([(cx - 10, cy + 40), (cx + 10, cy + 90)], fill=(180, 140, 90), outline=(100, 80, 40), width=2)
    # LED body with glowing effect
    draw1.ellipse([(cx - 30, cy - 30), (cx + 30, cy + 30)], fill=col, outline=(255, 255, 255), width=2)
    draw1.ellipse([(cx - 15, cy - 15), (cx + 15, cy + 15)], fill=(255, 255, 255))
    draw1.text((cx - 15, cy + 100), f"D{i+2}", fill=(200, 190, 240))

draw1.text((150, 680), "PROGRAMMABLE TIMING LOGIC • EMBEDDED C/C++ • GPIO CONTROL", fill=(124, 58, 237))
img1.save(os.path.join(PROJECT1_DIR, "led_controller_cover.jpg"), quality=95)

# 2. Detail Image: Breadboard Diagram
img1_sub, draw1_sub = create_cyber_canvas(1200, 800, "GPIO PINOUT & CIRCUIT SCHEMATIC", "Hardware Connections & Current-Limiting Resistor Array", "CIRCUIT SCHEMATIC // PROJECT 01")
draw1_sub.rectangle([(150, 220), (1050, 680)], fill=(15, 14, 25), outline=(167, 139, 250), width=2)
draw1_sub.text((200, 250), "ARDUINO DIGITAL PINS D2..D7 -> 220 Ohm RESISTORS -> HIGH-EFFICIENCY LEDs", fill=(255, 255, 255))
img1_sub.save(os.path.join(PROJECT1_DIR, "circuit_schematic.jpg"), quality=95)


# --- GENERATE PROJECT 2 IMAGES ---
# 1. Cover Image: Autonomous Obstacle Robot
img2, draw2 = create_cyber_canvas(1200, 800, "AUTONOMOUS OBSTACLE AVOIDANCE ROBOT", "4-Wheel Drive Micro-Robotic Platform • Ultrasonic Mapping", "PROJECT 02 // NEXTRONIX")

# Robot Chassis Representation
draw2.rectangle([(250, 220), (950, 620)], fill=(30, 28, 48), outline=(167, 139, 250), width=4)
draw2.text((280, 240), "4WD ACRYLIC CHASSIS", fill=(196, 181, 253))

# 4 Wheels
draw2.rectangle([(180, 240), (250, 360)], fill=(20, 20, 20), outline=(255, 180, 0), width=3) # Top Left
draw2.rectangle([(180, 480), (250, 600)], fill=(20, 20, 20), outline=(255, 180, 0), width=3) # Bottom Left
draw2.rectangle([(950, 240), (1020, 360)], fill=(20, 20, 20), outline=(255, 180, 0), width=3) # Top Right
draw2.rectangle([(950, 480), (1020, 600)], fill=(20, 20, 20), outline=(255, 180, 0), width=3) # Bottom Right

# Ultrasonic Sensor Head
draw2.ellipse([(540, 140), (660, 260)], fill=(40, 40, 60), outline=(0, 200, 255), width=3)
draw2.ellipse([(560, 170), (590, 200)], fill=(0, 255, 200)) # Left Transducer
draw2.ellipse([(610, 170), (640, 200)], fill=(0, 255, 200)) # Right Transducer
draw2.text((510, 110), "HC-SR04 ULTRASONIC + SG90 SERVO", fill=(0, 255, 200))

# L298N Motor Driver & Battery Pack
draw2.rectangle([(320, 320), (520, 520)], fill=(120, 20, 30), outline=(255, 100, 100), width=2)
draw2.text((340, 410), "L298N DRIVER", fill=(255, 255, 255))

draw2.rectangle([(620, 320), (880, 520)], fill=(40, 40, 40), outline=(100, 255, 100), width=2)
draw2.text((640, 410), "18650 BATTERY PACK", fill=(100, 255, 100))

# Ultrasonic Distance Scan Waves
for r in range(80, 240, 40):
    draw2.arc([(600 - r, 180 - r//2), (600 + r, 180 + r//2)], start=210, end=330, fill=(0, 255, 200), width=2)

img2.save(os.path.join(PROJECT2_DIR, "robot_cover.jpg"), quality=95)

# 2. Detail 1: HC-SR04 Ultrasonic Sensor
img2_1, draw2_1 = create_cyber_canvas(1200, 800, "HC-SR04 ULTRASONIC SCANNING MODULE", "SG90 Servo-Actuated 180° Panoramic Distance Scanning", "GALLERY 01 // PROJECT 02")
draw2_1.rectangle([(300, 240), (900, 640)], fill=(20, 25, 45), outline=(0, 200, 255), width=3)
draw2_1.text((340, 280), "ULTRASONIC DISTANCE SENSOR & SERVO SWEEP", fill=(0, 200, 255))
img2_1.save(os.path.join(PROJECT2_DIR, "ultrasonic_sensor_module.jpg"), quality=95)

# 3. Detail 2: L298N Motor Driver & Chassis
img2_2, draw2_2 = create_cyber_canvas(1200, 800, "L298N DUAL H-BRIDGE MOTOR DRIVER", "High-Torque DC Motors & PWM Speed Control", "GALLERY 02 // PROJECT 02")
draw2_2.rectangle([(300, 240), (900, 640)], fill=(40, 20, 35), outline=(255, 100, 150), width=3)
draw2_2.text((340, 280), "L298N MOTOR CONTROLLER & POWER DISTRIBUTION", fill=(255, 100, 150))
img2_2.save(os.path.join(PROJECT2_DIR, "motor_driver_chassis.jpg"), quality=95)

# 4. Detail 3: Field Navigation Test
img2_3, draw2_3 = create_cyber_canvas(1200, 800, "AUTONOMOUS NAVIGATION FIELD TEST", "Real-Time Obstacle Detection & Collision Avoidance Matrix", "GALLERY 03 // PROJECT 02")
draw2_3.rectangle([(300, 240), (900, 640)], fill=(25, 35, 25), outline=(100, 255, 100), width=3)
draw2_3.text((340, 280), "OBSTACLE MAPPING & DYNAMIC PATH REROUTING", fill=(100, 255, 100))
img2_3.save(os.path.join(PROJECT2_DIR, "field_navigation_trial.jpg"), quality=95)


# --- GENERATE VALID DEMO MP4 VIDEOS USING OPENCV ---
def generate_demo_video(output_path, title_text):
    fps = 30
    duration_sec = 5
    num_frames = fps * duration_sec
    w, h = 960, 540
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    out = cv2.VideoWriter(output_path, fourcc, fps, (w, h))
    
    for i in range(num_frames):
        frame = np.zeros((h, w, 3), dtype=np.uint8)
        frame[:, :] = (18, 17, 26)
        
        for x in range(0, w, 40):
            cv2.line(frame, (x, 0), (x, h), (45, 35, 65), 1)
        for y in range(0, h, 40):
            cv2.line(frame, (0, y), (w, y), (45, 35, 65), 1)
            
        t = i / fps
        pulse_r = int(60 + 30 * math.sin(t * 4 * math.pi))
        
        cv2.circle(frame, (w // 2, h // 2), pulse_r, (237, 58, 124), -1)
        cv2.circle(frame, (w // 2, h // 2), pulse_r + 10, (253, 181, 196), 2)
        
        for k in range(8):
            lx = 180 + k * 85
            ly = 380
            active = (int(t * 8) % 8) == k
            col = (60, 255, 100) if active else (80, 80, 80)
            cv2.circle(frame, (lx, ly), 22 if active else 14, col, -1)
            
        cv2.putText(frame, title_text.upper(), (40, 60), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 243, 245), 2)
        cv2.putText(frame, "NEXTRONIX // ROBOTICS & IOT DEMO VIDEO", (40, 95), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (196, 181, 253), 1)
        cv2.putText(frame, f"FRAME: {i+1}/{num_frames} | TIME: {t:.2f}s | STATUS: ACTIVE", (40, h - 40), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 200), 1)
        
        out.write(frame)
        
    out.release()

generate_demo_video(os.path.join(PROJECT1_DIR, "led_sequence_demo.mp4"), "Arduino LED Controller Demo")
generate_demo_video(os.path.join(PROJECT2_DIR, "obstacle_robot_demo.mp4"), "Autonomous Obstacle Robot Demo")

print("NEXTRONIX Media assets successfully generated!")
