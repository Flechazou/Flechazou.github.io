(function () {
  var VIDEO_SRC = '/videos/loading.mp4';
  var LOOP_END = 4;      // 页面加载中：循环播放 0~4 秒
  var FALLBACK = 8000;   // 加载完成后兜底：最多再等 8 秒强制关闭
  var FADE_MS = 800;     // 淡出动画时长

  var box = document.createElement('div');
  box.id = 'video-loader';
  box.innerHTML =
    '<video id="vl-video" autoplay muted playsinline src="' + VIDEO_SRC + '"></video>' +
    '<div id="video-skip">跳过</div>';
  document.documentElement.appendChild(box);
  document.documentElement.style.overflow = 'hidden';

  var video = box.querySelector('video');
  var skip = box.querySelector('#video-skip');
  var pageLoaded = false;
  var finished = false;

  function hideLoader() {
    if (finished) return;
    finished = true;
    box.classList.add('fade-out');
    setTimeout(function () {
      box.style.display = 'none';
      document.documentElement.style.overflow = '';
    }, FADE_MS);
  }

  // 循环控制：未加载完时到 4 秒跳回 0；加载完后播到结尾关闭
  video.addEventListener('timeupdate', function () {
    if (!pageLoaded) {
      if (video.currentTime >= LOOP_END) video.currentTime = 0;
    } else if (video.duration && video.currentTime >= video.duration - 0.15) {
      hideLoader();
    }
  });

  video.addEventListener('loadedmetadata', function () {
    video.currentTime = 0;
  });

  window.addEventListener('load', function () {
    pageLoaded = true;
    setTimeout(hideLoader, FALLBACK);
  });

  skip.addEventListener('click', hideLoader);
})();
