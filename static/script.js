document.addEventListener('DOMContentLoaded', () => {
    // State
    let beads = 0;
    let malas = 0;
    const TOTAL_BEADS = 108;

    // DOM Elements
    const beadDisplay = document.getElementById('beadCount');
    const malaDisplay = document.getElementById('malaCount');
    const progressBar = document.getElementById('progressBar');
    const resetBtn = document.getElementById('resetBtn');
    const hapticBtn = document.getElementById('hapticBtn');
    const reelsContainer = document.getElementById('reelsContainer');
    const swipePrompt = document.getElementById('swipePrompt');

    // Settings
    let hapticsEnabled = true;

    // Load from local storage
    function loadData() {
        const storedBeads = localStorage.getItem('japa_beads');
        const storedMalas = localStorage.getItem('japa_malas');

        if (storedBeads) {
            beads = parseInt(storedBeads);
        }
        if (storedMalas) {
            malas = parseInt(storedMalas);
        }
    }

    // Save to local storage
    function saveData() {
        localStorage.setItem('japa_beads', beads);
        localStorage.setItem('japa_malas', malas);
    }

    // Trigger Haptic Feedback
    function triggerHaptic(type = 'light') {
        if (!hapticsEnabled || !navigator.vibrate) return;

        try {
            if (type === 'light') {
                navigator.vibrate(20);
            } else if (type === 'heavy') {
                navigator.vibrate([50, 50, 50]);
            }
        } catch (e) {
            console.log("Haptics not supported on this device.");
        }
    }

    // Show Divine Flash for Mala complete
    function showDivineFlash() {
        const flash = document.createElement('div');
        flash.classList.add('divine-flash');
        document.body.appendChild(flash);

        // Extra haptic pulse for divine feeling
        if (hapticsEnabled && navigator.vibrate) {
            try { navigator.vibrate([100, 200, 100, 200, 300]); } catch (e) { }
        }

        setTimeout(() => {
            flash.remove();
        }, 3500);
    }

    function popValue(element) {
        element.classList.add('pop');
        setTimeout(() => {
            element.classList.remove('pop');
        }, 200);
    }

    function updateBeads(newBeadCount, save = true) {
        beads = newBeadCount;
        beadDisplay.innerText = beads;
        popValue(beadDisplay);

        const percentage = (beads / TOTAL_BEADS) * 100;
        progressBar.style.width = `${percentage}%`;

        if (save) saveData();
    }

    function updateMalas(newMalaCount) {
        malas = newMalaCount;
        malaDisplay.innerText = malas;
        popValue(malaDisplay);
        saveData();
    }

    function incrementCounter() {
        let nextBead = beads + 1;

        if (nextBead >= TOTAL_BEADS) {
            // Mala completed
            updateBeads(0);
            updateMalas(malas + 1);
            triggerHaptic('heavy');
            showDivineFlash();
        } else {
            // Normal increment
            updateBeads(nextBead);
            triggerHaptic('light');
        }
    }


    /* -------------------------------------
       Reel Generation & Snapping Logic
       ------------------------------------- */

    const phrases = [
        "Radhe Radhe", "राधे राधे",
        "Hare Krishna", "हरे कृष्ण",
        "Jai Shri Krishna", "जय श्री कृष्ण",
        "Shyam", "श्याम"
    ];

    const gradients = [
        "linear-gradient(45deg, #1e3c72 0%, #2a5298 100%)", /* Blue */
        "linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)", /* Pink */
        "linear-gradient(to top, #09203f 0%, #537895 100%)", /* Dark Slate */
        "linear-gradient(120deg, #f6d365 0%, #fda085 100%)", /* Orange Morning */
        "linear-gradient(to right, #434343 0%, black 100%)", /* Dark */
        "linear-gradient(to top, #30cfd0 0%, #330867 100%)"  /* Purple teal */
    ];

    let currentReelIndex = 0;

    function createReelElement(index) {
        const reel = document.createElement('div');
        reel.classList.add('reel');
        reel.setAttribute('data-index', index);

        // Give it a random gradient background
        const bgIndex = Math.floor(Math.random() * gradients.length);
        reel.style.background = gradients[bgIndex];

        // Give it a random phrase
        const phraseIndex = Math.floor(Math.random() * phrases.length);

        const content = document.createElement('div');
        content.classList.add('reel-content');

        const text = document.createElement('div');
        text.classList.add('chant-text');
        text.innerText = phrases[phraseIndex];

        content.appendChild(text);
        reel.appendChild(content);

        return reel;
    }

    const observerOptions = {
        root: reelsContainer,
        rootMargin: '0px',
        threshold: 0.6 // Element is considered active when 60% of it is in viewport
    };

    const reelObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const reelIndex = parseInt(entry.target.getAttribute('data-index'));

                // If we snapped to a new, higher index reel, count it!
                if (reelIndex > currentReelIndex) {
                    incrementCounter();
                    if (swipePrompt) swipePrompt.classList.add('hidden');
                }

                currentReelIndex = reelIndex;

                // Add active class for animations
                document.querySelectorAll('.reel').forEach(r => r.classList.remove('active'));
                entry.target.classList.add('active');

                // Infinite generation padding: When we reach near the end, add more
                const totalReels = reelsContainer.childElementCount;
                if (reelIndex >= totalReels - 3) {
                    const newReel = createReelElement(totalReels);
                    reelsContainer.appendChild(newReel);
                    reelObserver.observe(newReel); // Observe the new reel
                }
            }
        });
    }, observerOptions);


    function initializeReels() {
        // Preload first 5 reels
        for (let i = 0; i < 5; i++) {
            const reel = createReelElement(i);
            reelsContainer.appendChild(reel);
            reelObserver.observe(reel);
        }
    }


    // Buttons
    resetBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to reset your Japa counts?")) {
            updateBeads(0);
            updateMalas(0);
            triggerHaptic('heavy');
            // reset scroll position as well
            currentReelIndex = 0;
            reelsContainer.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    hapticBtn.addEventListener('click', () => {
        hapticsEnabled = !hapticsEnabled;
        if (hapticsEnabled) {
            hapticBtn.classList.add('active');
            triggerHaptic('light');
        } else {
            hapticBtn.classList.remove('active');
        }
    });

    // Initialize
    loadData();
    updateBeads(beads, false); // initial display, dont save over itself immediately
    updateMalas(malas);
    initializeReels();
});
