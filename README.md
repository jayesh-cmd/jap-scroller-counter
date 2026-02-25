# Japa Reels Counter (Jap Scroller)

A mindful, mobile-friendly web application designed as a digital Japa mala. Instead of relying on traditional button clicks, this app uses a satisfying scrolling/swiping motion—similar to short-form video reels—to increment your bead count.

The app is built using Python and Flask for the backend, and vanilla HTML, CSS, and JS for a fast, responsive frontend experience.

## Features

- **Scroll-to-Count**: Simply swipe up on mobile devices or scroll on desktop to count your chants.
- **Mala Tracking**: Automatically updates your progress; every 108 beads complete a full Mala.
- **Progress Visualization**: A built-in progress bar shows you exactly how close you are to finishing the current Mala.
- **Haptic Feedback**: Simulates the tactile sensation of a physical bead (works on supported devices).
- **Minimalist Aesthetic**: Clean glassmorphism UI with a serene, distraction-free environment.

## Requirements

The core dependency for this project is Python and Flask minimal setup.
See `requirements.txt`.

- Python 3.7+
- Flask

## Step-by-Step Guide

### 1. Prerequisite Setup
Ensure you have Python installed on your computer. You can check this by running `python --version` alongside pip: `pip --version` in your terminal.

### 2. Prepare the Directory
Download or clone the project and navigate into the `jap-scroller` root directory using your terminal:
```bash
cd /path/to/jap-scroller
```

### 3. Create a Virtual Environment (Recommended)
It is best practice to keep dependencies isolated:
```bash
# To create the venv folder
python3 -m venv venv
```

### 4. Activate the Virtual Environment
- **macOS and Linux**: 
  ```bash
  source venv/bin/activate
  ```
- **Windows**:
  ```bash
  venv\Scripts\activate
  ```

### 5. Install Dependencies
Quickly install the required dependencies (Flask) from the requirements file:
```bash
pip install -r requirements.txt
```

### 6. Run the Application
Start up the Flask server to host your app locally:
```bash
python app.py
```

### 7. Access in Your Browser
Open up a web browser (or mobile browser if on the same network) and go to:
```
http://localhost:5050
```

### 8. Chant & Be Mindful
Once the page loads, you can start scrolling down (or swiping up on mobile) to increase your bead counts! Use the reset button anytime you need a fresh start or hit the haptic button to trigger vibration.
