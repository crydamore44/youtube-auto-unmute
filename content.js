// YouTube Auto Unmute
// Unmutes the player whenever a new video loads on a watch page or Shorts.
// Runs in the page's own context so it can call YouTube's player API.
(() => {
  let timer = null;

  const onVideoPage = () =>
    location.pathname === '/watch' || location.pathname.startsWith('/shorts/');

  const unmute = () => {
    if (!onVideoPage()) return;

    // YouTube's player API
    const player = document.getElementById('movie_player');
    if (player && typeof player.isMuted === 'function' && player.isMuted()) {
      player.unMute();
    }

    // Fallback: the raw <video> element
    const video = document.querySelector('video.html5-main-video');
    if (video && video.muted) {
      video.muted = false;
    }
  };

  // Retry for a few seconds, since the mute can happen after the video loads.
  // Stops afterwards, so you can still mute manually without it fighting you.
  const burst = () => {
    clearInterval(timer);
    let tries = 0;
    unmute();
    timer = setInterval(() => {
      unmute();
      if (++tries >= 16) clearInterval(timer); // ~4 seconds
    }, 250);
  };

  // YouTube is a single-page app: this fires on every new video you click
  document.addEventListener('yt-navigate-finish', burst);

  // Also catch the video element loading (media events don't bubble, so capture)
  document.addEventListener('loadstart', (e) => {
    if (e.target instanceof HTMLVideoElement) burst();
  }, true);

  // First page load
  window.addEventListener('load', burst);
})();
