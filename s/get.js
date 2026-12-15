// Links inside images shared from the app (docs/prd/PRD_ShareV3.md N7, N8). The paths /s/v, /s/c and
// /s/p are printed in pictures people keep: never rename or remove them. To count one kind of share
// separately, change its campaign here.
(function () {
  var CAMPAIGNS = { v: 'app_share', c: 'app_share', p: 'app_share' };

  /** The App Store address for a page path such as "/s/v/". */
  function storeUrl(path) {
    var key = path.split('/')[2];
    return 'https://apps.apple.com/app/id6836316322?pt=129823667&ct=' + (CAMPAIGNS[key] || 'app_share') + '&mt=8';
  }

  /** 'apple' goes to the App Store, 'android' sees the "Coming to Android" line, 'other' the page. */
  function device(ua, touchPoints) {
    if (/iPhone|iPod|iPad/.test(ua)) return 'apple';
    // An iPad asks for desktop sites, so it says it is a Mac; only an iPad has touch.
    if (/Macintosh/.test(ua) && touchPoints > 1) return 'apple';
    return /Android/.test(ua) ? 'android' : 'other';
  }

  if (typeof module !== 'undefined') {
    module.exports = { storeUrl: storeUrl, device: device };
    return;
  }

  var url = storeUrl(location.pathname);
  document.getElementById('get').href = url;
  var kind = device(navigator.userAgent, navigator.maxTouchPoints || 0);
  if (kind === 'android') document.getElementById('android').hidden = false;
  if (kind === 'apple') location.replace(url);
})();
