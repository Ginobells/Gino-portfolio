document.querySelectorAll("#year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

var mapElement = document.getElementById("experience-map");

if (mapElement) {
    var statusElement = document.getElementById("map-status");
    var searchForm = document.getElementById("place-search");
    var searchInput = document.getElementById("place-search-input");
    var searchOptions = document.getElementById("place-search-options");
    var places = [
        { name: "My Home", latitude: 8.361313, longitude: 124.865563 },
        { name: "Northern Bukidnon State College", latitude: 8.359620, longitude: 124.868080 },
        { name: "Jollibee Manolo Fortich", latitude: 8.3673813, longitude: 124.8653005 },
        { name: "Dalag-Ayan Chapel", latitude: 8.360600, longitude: 124.865100 },
        { name: "Manolo Fortich Police Station", latitude: 8.36954, longitude: 124.86806 },
        { name: "Manolo Fortich Fire Station", latitude: 8.36935, longitude: 124.86795 },
        { name: "Manolo Fortich Municipal Hall", latitude: 8.371730, longitude: 124.856430 },
        { name: "Pongol Barangay Hall", latitude: 8.2791, longitude: 124.7481 },
        { name: "Libona National High School", latitude: 8.31739, longitude: 124.79272 },
        { name: "Damilag Centennial Plaza", latitude: 8.367500, longitude: 124.865600 },
        { name: "Dalag-Ayan Elementary School", latitude: 8.360900, longitude: 124.864500 }
    ];

    function initializeMap() {
        if (!window.L) {
            statusElement.textContent = "The map could not load. Please check your internet connection.";
            return;
        }

        var map = L.map(mapElement, { scrollWheelZoom: false });
        var markers = [];
        var options = document.createDocumentFragment();

        L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);

        places.forEach(function (place) {
            var option = document.createElement("option");
            option.value = place.name;
            options.appendChild(option);

            var marker = L.marker([place.latitude, place.longitude])
                .addTo(map)
                .bindPopup("<strong>" + place.name + "</strong>");

            marker.on("click", function () {
                map.flyTo([place.latitude, place.longitude], 17);
                statusElement.textContent = "Showing " + place.name + ".";
            });
            markers.push({ place: place, marker: marker });
        });

        searchOptions.appendChild(options);
        map.fitBounds(markers.map(function (entry) {
            return [entry.place.latitude, entry.place.longitude];
        }), { padding: [28, 28] });
        statusElement.textContent = places.length + " locations on the map.";

        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var query = searchInput.value.trim().toLowerCase();
            if (!query) {
                statusElement.textContent = "Enter a location name to search.";
                searchInput.focus();
                return;
            }

            var result = markers.find(function (entry) {
                return entry.place.name.toLowerCase() === query;
            }) || markers.find(function (entry) {
                return entry.place.name.toLowerCase().includes(query);
            });

            if (!result) {
                statusElement.textContent = "No matching location found.";
                return;
            }

            map.flyTo([result.place.latitude, result.place.longitude], 17);
            result.marker.openPopup();
            statusElement.textContent = "Showing " + result.place.name + ".";
        });
    }

    if (window.L) {
        initializeMap();
    } else {
        window.addEventListener("load", initializeMap);
    }
}
