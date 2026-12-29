"""Nabu Guides. Run python3 track.py take.mov beside your footage.
Outputs a silent outline preview and sheet corners in decoded video pixels.
For the 1080 x 2160 Nabu starter pattern only. Requires OpenCV contrib >=4.8.
"""
import csv
from pathlib import Path
import sys
import cv2 as cv
import numpy as np

if len(sys.argv) != 2:
    raise SystemExit("Usage: python3 track.py take.mov")
src = Path(sys.argv[1])
movie = src.with_name(src.stem + "-track.mp4")
table = src.with_name(src.stem + "-track.csv")
if movie.exists() or table.exists():
    raise SystemExit("Move the existing track files before running again.")
cap = cv.VideoCapture(str(src))
ok, frame = cap.read()
if not ok:
    raise SystemExit("Cannot decode the video. Try a local H.264 MP4.")
writer = cv.VideoWriter(str(movie), cv.VideoWriter_fourcc(*"mp4v"),
                        cap.get(cv.CAP_PROP_FPS) or 24, frame.shape[1::-1])
if not writer.isOpened():
    raise SystemExit("Cannot open MP4 writer.")
detector = cv.aruco.ArucoDetector(cv.aruco.getPredefinedDictionary(cv.aruco.DICT_APRILTAG_36h11))
sheet = np.float32([[0, 0], [1079, 0], [1079, 2159], [0, 2159]])
tile = np.float32([[0, 0], [431, 0], [431, 431], [0, 431]])
n = hits = 0
with table.open("x", newline="") as out:
    rows = csv.writer(out)
    rows.writerow("frame,tracked,tl_x,tl_y,tr_x,tr_y,br_x,br_y,bl_x,bl_y".split(","))
    while ok:
        boxes, ids, _ = detector.detectMarkers(cv.cvtColor(frame, cv.COLOR_BGR2GRAY))
        a, b = [], []
        for box, tag in zip(boxes, ids.flatten() if ids is not None else []):
            if 10 <= tag <= 17:
                row, col = divmod(int(tag) - 10, 2)
                a.extend(tile + (54 + 540 * col, 54 + 540 * row))
                b.extend(box[0])
        coords = []
        if len(a) >= 8:
            H, mask = cv.findHomography(np.float32(a), np.float32(b), cv.RANSAC, 3.0)
            if H is not None and mask.sum() >= 8:
                pts = cv.perspectiveTransform(sheet[None], H)[0]
                if np.isfinite(pts).all() and cv.isContourConvex(pts):
                    coords = [round(float(p), 2) for p in pts.ravel()]
                    cv.polylines(frame, [np.rint(pts).astype(np.int32)], True, (10, 180, 255), 3, cv.LINE_AA)
                    hits += 1
        rows.writerow([n, int(bool(coords))] + (coords or [""] * 8))
        writer.write(frame)
        n += 1
        ok, frame = cap.read()
cap.release()
writer.release()
print(f"Tracked {hits} of {n} frames. See {movie} and {table}.")
