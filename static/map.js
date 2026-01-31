async function initMap() {
    const { Map } = await google.maps.importLibrary("maps");

    const map = new Map(document.getElementById("map"), {
        center: { lat: 17.2428731, lng: 78.4800097 },
        zoom: 8,
    });

    const recyclingCentersA = [
        { name: "Center A", lat: 17.2428731, lng: 78.4800097 },
        { name: "Center B", lat: 17.4098834, lng: 78.3542974 },
        { name: "Center C", lat: 17.3784116, lng: 78.4203363 },
    ];

    const recyclingCentersB = [
        { name: "Center D", lat: 17.4455819, lng: 78.3490651 },
        { name: "Center E", lat: 17.4733795, lng: 78.337951 },
    ];

    function createMarker(center, iconUrl, size) {
        const marker = new google.maps.Marker({
            position: center,
            map: map,
            title: center.name,
            icon: {
                url: iconUrl,
                scaledSize: new google.maps.Size(size, size)
            }
        });

        const infowindow = new google.maps.InfoWindow({
            content: center.name
        });

        marker.addListener('click', function () {
            infowindow.open(map, marker);
        });

        return marker;
    }

    for (let center of recyclingCentersA) {
        createMarker(center);
    }

    for (let center of recyclingCentersB) {
        createMarker(center, 'https://static.vecteezy.com/system/resources/previews/023/652/060/original/green-map-pointer-icon-on-a-transparent-background-free-png.png', 50);
    }
}

initMap();
//https://static.vecteezy.com/system/resources/previews/023/652/060/original/green-map-pointer-icon-on-a-transparent-background-free-png.png