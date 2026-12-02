let savedVolume = 1.0;
let savedMuted = false;
let savedPlaybackRate = 1.0;
let wasAdPlaying = false;

function handleYouTubeAds() {
  const player = document.querySelector(".html5-video-player");
  const video = document.querySelector("video.html5-main-video");

  if (!player || !video) return;

  // YouTube adds 'ad-showing' or 'ad-interrupting' to the player container during commercials
  const isAdPlaying =
    player.classList.contains("ad-showing") ||
    player.classList.contains("ad-interrupting");

  if (isAdPlaying) {
    // Save your normal volume & speed right before muting the ad
    if (!wasAdPlaying) {
      savedVolume = video.volume;
      savedMuted = video.muted;
      savedPlaybackRate = video.playbackRate || 1.0;
      wasAdPlaying = true;
    }

    // Mute and fast-forward the ad (16x is Chrome's maximum supported HTML5 video speed)
    if (!video.muted) {
      video.muted = true;
    }
    if (video.playbackRate < 16) {
      try {
        video.playbackRate = 16;
      } catch (e) {
        // Ignore if YouTube briefly locks playbackRate during ad initialization
      }
    }

    // Click any available Skip button immediately
    const skipSelectors = [
      ".ytp-ad-skip-button",
      ".ytp-ad-skip-button-modern",
      ".ytp-skip-ad-button",
      "button[id^='skip-button']"
    ];

    for (const selector of skipSelectors) {
      const skipBtn = document.querySelector(selector);
      if (skipBtn && skipBtn.offsetParent !== null) {
        skipBtn.click();
        break;
      }
    }
  } else if (wasAdPlaying) {
    // Ad finished: restore your original volume, mute state, and playback speed
    video.muted = savedMuted;
    video.volume = savedVolume;
    video.playbackRate = savedPlaybackRate;
    wasAdPlaying = false;
  }
}

// Check every 100ms for instant muting & skipping with near-zero CPU impact
setInterval(handleYouTubeAds, 100);
