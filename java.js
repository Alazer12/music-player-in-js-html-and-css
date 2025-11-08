
          
            let progress = document.getElementById("Progress");
            let song = document.getElementById("song");
            let ctrlIcon = document.getElementById("ctrlIcon");
           
           song.onloadedmetadata = function(){
                progress.max = song.duration;
                progress.value=song.currentTime;
            }
            function playPause() {
               const song = document.getElementById("song");
                const ctrlIcon = document.getElementById("ctrlIcon");

             if (song.paused) {
                    song.play();
            ctrlIcon.src = "media/C.png"; // change to pause image
                    } else {
                    song.pause();
                     ctrlIcon.src = "media/D.png";  // change back to play image
                            }
                            }
                             
            song = document.getElementById("song");
            progress = document.getElementById("progress");
            song.addEventListener("loadedmetadata", () => {
                progress.max = song.duration;
                });
                song.addEventListener("timeupdate", () => {
                progress.value = song.currentTime;
                });
                progress.addEventListener("input", () => {
                    song.currentTime = progress.value;
                    });
                            
                    function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// When metadata loads (song duration becomes available)
song.addEventListener("loadedmetadata", () => {
  progress.max = song.duration;
  timer.textContent = `0:00 / ${formatTime(song.duration)}`;
});

// Update progress bar and timer as the song plays
song.addEventListener("timeupdate", () => {
  progress.value = song.currentTime;
  timer.textContent = `${formatTime(song.currentTime)} / ${formatTime(song.duration)}`;
});

// Allow user to seek through song
progress.addEventListener("input", () => {
  song.currentTime = progress.value;
});
       