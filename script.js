const scrollViewport = document.querySelector('.main-scroll-viewport');
const adBanner       = document.getElementById('smartChannelAd');

function onScroll() {
  if (scrollViewport.scrollTop > 0) {
    adBanner.classList.add('is-expanded');
  } else {
    adBanner.classList.remove('is-expanded');
  }
}

scrollViewport.addEventListener('scroll', onScroll, { passive: true });
