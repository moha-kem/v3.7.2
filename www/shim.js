/* Storage + backup helpers for phone/browser. Electron's preload already provides window.api. */
(function () {
  if (!window.api) {
    var K = function (n) { return 'coffee_' + (n || 'contracts'); };
    window.api = {
      load: function (n) { try { return Promise.resolve(JSON.parse(localStorage.getItem(K(n)))); } catch (e) { return Promise.resolve(null); } },
      save: function (d, n) { try { localStorage.setItem(K(n), JSON.stringify(d)); return Promise.resolve(true); } catch (e) { return Promise.resolve(false); } },
      openFolder: function () {}
    };
    document.addEventListener('DOMContentLoaded', function () {
      var fo = document.getElementById('fo'); if (fo) fo.style.display = 'none';
    });
  }
  var C = window.Capacitor;
  if (C && C.isNativePlatform && C.isNativePlatform()) {
    window.mobileShare = function (name, text) {
      var P = C.Plugins;
      return P.Filesystem.writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' })
        .then(function (r) { return P.Share.share({ title: name, url: r.uri, dialogTitle: 'Save or send ' + name }); })
        .catch(function (e) { if (!/cancel/i.test(String(e && e.message || e))) alert('Could not share file: ' + (e && e.message || e)); });
    };
    document.addEventListener('DOMContentLoaded', function () {
      ['ij', 'ic'].forEach(function (i) { var e = document.getElementById(i); if (e) e.removeAttribute('accept'); });
      var rp = document.getElementById('rprint'); if (rp) rp.style.display = 'none';
    });
  }
})();
