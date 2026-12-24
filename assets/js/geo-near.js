(function () {
  function distanceKm(a, b) {
    var r = 6371;
    var dLat = (b.lat - a.lat) * Math.PI / 180;
    var dLng = (b.lng - a.lng) * Math.PI / 180;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * r * Math.asin(Math.sqrt(s));
  }

  function formatKm(km) {
    if (!isFinite(km)) return "";
    if (km < 0.1) return "0.1km 미만";
    return km.toFixed(1) + "km";
  }

  function request(onOk, onFail) {
    if (!navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== "function") {
      if (onFail) onFail();
      return;
    }
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos && pos.coords ? pos.coords.latitude : NaN;
      var lng = pos && pos.coords ? pos.coords.longitude : NaN;
      if (!isFinite(lat) || !isFinite(lng)) {
        if (onFail) onFail();
        return;
      }
      onOk({ lat: lat, lng: lng });
    }, function () {
      if (onFail) onFail();
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  }

  function userIcon() {
    return L.divIcon({
      className: "",
      html: '<div class="user-loc-pin" aria-hidden="true"></div>',
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });
  }

  window.BPGeo = {
    distanceKm: distanceKm,
    formatKm: formatKm,
    request: request,
    userIcon: userIcon
  };
})();
