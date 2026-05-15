function updateDate() {
    const now = new Date();

    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };

    const formattedDate = now.toLocaleDateString(undefined, options);
    document.getElementById("date").textContent = formattedDate;
}

updateDate();

 function updateClock() {
  const now = new Date();
  let hours = now.getHours().toString().padStart(2, '0');
  let minutes = now.getMinutes().toString().padStart(2, '0');
  let seconds = now.getSeconds().toString().padStart(2, '0');
  
  document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();
const video = document.getElementById("kornMP4");
const audio = document.getElementById("kornMP3");
audio.volume = 0.4;

// This function starts audio + resyncs video
function startAudioSync() {
  // Reset both to start
  video.currentTime = 0;
  audio.currentTime = 0;

  // Play audio safely
  audio.play().catch(() => {
    console.log("Audio blocked by browser — will play on next interaction");
  });

  document.removeEventListener("keydown", startAudioSync);
}

document.addEventListener("keydown", startAudioSync);