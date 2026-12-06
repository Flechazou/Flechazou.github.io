// 文章页背景自动跟随封面图：有封面时显示整页封面背景，无封面/离开文章页则无背景图
(function () {
  function syncPostBg() {
    var header = document.getElementById('page-header');
    var webBg = document.getElementById('web_bg');
    var postBgUrl = (header && header.classList.contains('post-bg')) ? header.style.backgroundImage : '';

    // 记录原本存在的全局背景层的默认背景（兼容以后重新开启全局背景的情况）
    if (webBg && typeof webBg.dataset.defaultBg === 'undefined') {
      webBg.dataset.defaultBg = webBg.style.backgroundImage || '';
    }

    if (postBgUrl) {
      // 文章页有封面图：确保背景层存在（没有则动态创建），并设为封面图
      if (!webBg) {
        webBg = document.createElement('div');
        webBg.id = 'web_bg';
        webBg.setAttribute('data-created', '1');
        document.body.insertBefore(webBg, document.body.firstChild);
      }
      webBg.style.backgroundImage = postBgUrl;
    } else if (webBg) {
      if (webBg.getAttribute('data-created')) {
        // 动态创建的背景层，离开文章页后移除（即无背景图）
        webBg.parentNode.removeChild(webBg);
      } else {
        // 原本就有的全局背景层，恢复其默认背景
        webBg.style.backgroundImage = webBg.dataset.defaultBg || '';
      }
    }
  }

  document.addEventListener('DOMContentLoaded', syncPostBg);
  document.addEventListener('pjax:complete', syncPostBg);
})();
