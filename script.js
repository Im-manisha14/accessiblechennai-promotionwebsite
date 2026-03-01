document.addEventListener('DOMContentLoaded', () => {
    const btnTouch = document.getElementById('mode-touch');
    const btnVoice = document.getElementById('mode-voice');
    const heroTitle = document.getElementById('hero-title');
    const inputStart = document.getElementById('start');
    const inputDest = document.getElementById('dest');
    const btnRoutes = document.getElementById('btn-routes');
    const resultBox = document.getElementById('route-result');

    let isVoiceMode = false;

    function toggleAppMode(voiceEnabled) {
        isVoiceMode = voiceEnabled;
        if(voiceEnabled) {
            btnVoice.classList.add('active');
            btnTouch.classList.remove('active');
            heroTitle.textContent = "Tell us where to go.";
            inputStart.placeholder = "Listening for pickup... 🎙️";
            inputDest.placeholder = "Listening for destination... 🎙️";
            btnRoutes.textContent = "Start Voice Guidance";
            btnRoutes.style.backgroundColor = "var(--deep-red)";
        } else {
            btnTouch.classList.add('active');
            btnVoice.classList.remove('active');
            heroTitle.textContent = "Request an accessible route";
            inputStart.placeholder = "Enter starting location";
            inputDest.placeholder = "Enter destination";
            btnRoutes.textContent = "See routes";
            btnRoutes.style.backgroundColor = "var(--dark-black)";
        }
        resultBox.style.display = 'none';
    }

    btnTouch.addEventListener('click', () => toggleAppMode(false));
    btnVoice.addEventListener('click', () => toggleAppMode(true));

    btnRoutes.addEventListener('click', () => {
        const dest = inputDest.value.trim();
        if(!dest) {
            resultBox.style.display = 'block';
            resultBox.style.color = "var(--deep-red)";
            resultBox.textContent = "Please enter a destination.";
            return;
        }
        
        btnRoutes.textContent = "Loading...";
        btnRoutes.disabled = true;

        setTimeout(() => {
            resultBox.style.display = 'block';
            resultBox.style.color = "var(--dark-black)";
            
            if(isVoiceMode) {
                resultBox.innerHTML = `🎙️ Audio Route: "Path to ${dest} verified. Elevators are functional."`;
            } else {
                resultBox.innerHTML = `Accessible route to <strong>${dest}</strong> found via wheelchair-friendly paths.`;
            }
            
            btnRoutes.textContent = isVoiceMode ? "Start Voice Guidance" : "See routes";
            btnRoutes.disabled = false;
        }, 1000);
    });
});
