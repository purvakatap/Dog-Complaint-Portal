from flask import Flask, request, jsonify
from ultralytics import YOLO
import os

app = Flask(__name__)
model = YOLO("yolov8s.pt")


@app.route("/detect", methods=["POST"])
def detect():
    print("FILES RECEIVED:", request.files)

    if "media" not in request.files:
        return jsonify({"dog": False})

    file = request.files["media"]
    filepath = "temp_upload.jpg"
    file.save(filepath)

    results = model(filepath, conf=0.25)
    os.remove(filepath)

    found_dog = False

    for r in results:
        if r.boxes is None:
            continue

        for i, c in enumerate(r.boxes.cls):
            label = model.names[int(c)].lower()
            conf = float(r.boxes.conf[i])

            print("DETECTED:", label, "CONF:", conf )

            # Accept dog or similar animals if confidence is reasonable
            if label in ["dog"] and conf > 0.2:
                found_dog = True

    # 🔑 ALWAYS return a response
    return jsonify({"dog": found_dog})



if __name__ == "__main__":
    app.run(port=5001)
