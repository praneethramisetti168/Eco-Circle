function initMap() {
    // Placeholder - you'll need to customize based on how you fetch recycling center data
    const recyclingCenters = [
        { name: "Center A", lat: 40.7484, lng: -73.9857 }, // Example coordinates (NYC)
        // ... add more centers
    ];

    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 12,
        center: recyclingCenters[0]  // Center on the first location
    });

    recyclingCenters.forEach(center => {
        new google.maps.Marker({
            position: center,
            map: map,
            title: center.name
        });
    });
}
