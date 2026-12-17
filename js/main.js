// Click the play button to swap the thumbnail for the YouTube player
document.querySelectorAll('.video').forEach(function (v) {
  var play = v.querySelector('.video-play');
  if (!play) return;
  play.addEventListener('click', function () {
    var frame = v.querySelector('.video-frame');
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0';
    iframe.title = 'Gameplay video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    frame.innerHTML = '';
    frame.appendChild(iframe);
    iframe.focus();
  });
});
