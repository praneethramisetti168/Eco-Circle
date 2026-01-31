async function initMap() {
    const { Map } = await google.maps.importLibrary("maps");

    map = new Map(document.getElementById("map"), {
        center: { lat: 17.2428731, lng: 78.4800097 },
        zoom: 8,
    });

    const recyclingCenters = [
        { name: "Center A", lat: 17.2428731, lng: 78.4800097 },
        { name: "Center B", lat: 17.4098834, lng: 78.3542974 },
        { name: "Center C", lat: 17.3784116, lng: 78.4203363 },
        { name: "Center D", lat: 17.4455819, lng: 78.3490651 },
        { name: "Center E", lat: 17.4733795, lng: 78.337951 },
    ];

    for (let center of recyclingCenters) {
        const marker = new google.maps.Marker({
            position: center,
            map: map,
            title: center.name,
        });

        const infowindow = new google.maps.InfoWindow({
            content: center.name
        });

        marker.addListener('click', function () {
            infowindow.open(map, marker);
        });
    }

}
initMap();