/* global google */
(function waitForGoogle() {
    if (!window.google || !window.google.maps) {
        return setTimeout(waitForGoogle, 100);
    }

    initGoogleMap();
})();

function initGoogleMap() {

    var myLatlng = new google.maps.LatLng(40.69847032728747, -73.9514422416687);

    var mapOptions = {
        zoom: 7,
        center: myLatlng,
        scrollwheel: false,
        styles: [
            {
                featureType: "administrative.country",
                elementType: "geometry",
                stylers: [
                    { visibility: "simplified" },
                    { hue: "#ff0000" }
                ]
            }
        ]
    };

    var mapElement = document.getElementById("map");
    var map = new google.maps.Map(mapElement, mapOptions);

    var addresses = ["Ayodhya , India"];

    for (let x = 0; x < addresses.length; x++) {
        fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?address=${addresses[x]}&key=YOUR_API_KEY`
        )
            .then((res) => res.json())
            .then((data) => {
                const p = data.results[0].geometry.location;
                const latlng = new google.maps.LatLng(p.lat, p.lng);

                new google.maps.Marker({
                    position: latlng,
                    map: map,
                    icon: "images/loc.png"
                });
            });
    }
}
