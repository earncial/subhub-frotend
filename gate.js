 var b = window.AndroidDownload;
  var oldApp = !!b && typeof b.saveFile === 'function';
  location.replace(oldApp
    ? '/update.html'
    : 'https://subhub.ng' + location.pathname + location.search + location.hash);
