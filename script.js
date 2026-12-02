
/* =========================================
   LPU SMART CAMPUS NAVIGATOR
   STEP 1 + STEP 2 COMPLETE JAVASCRIPT
========================================= */


// =========================================
// 1. LPU CAMPUS REFERENCE LOCATION
// =========================================

// Approximate university reference coordinates.
// This is not a verified building entrance.

const LPU_LOCATION = [31.25492, 75.70462];


// =========================================
// 2. INITIALIZE LEAFLET MAP
// =========================================

const map = L.map("map").setView(LPU_LOCATION, 16);


// =========================================
// 3. ADD OPENSTREETMAP TILES
// =========================================

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,

        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }
).addTo(map);


// =========================================
// 4. ADD LPU CAMPUS MARKER
// =========================================

const lpuMarker = L.marker(LPU_LOCATION)
    .addTo(map);

lpuMarker.bindPopup(`
    <div style="text-align:center; min-width:180px;">

        <h3 style="color:#1746a2;">
            Lovely Professional University
        </h3>

        <p>Phagwara, Punjab, India</p>

        <strong>Campus Reference Point</strong>

    </div>
`);

lpuMarker.openPopup();


// =========================================
// 5. GPS LOCATION VARIABLES
// =========================================

let userMarker = null;

let accuracyCircle = null;


// =========================================
// 6. LOCATION STATUS FUNCTION
// =========================================

function updateStatus(message) {

    const status = document.getElementById(
        "location-status"
    );

    status.textContent = message;

}


// =========================================
// 7. GET USER CURRENT LOCATION
// =========================================

function getLocation() {

    if (!navigator.geolocation) {

        alert(
            "Your browser does not support GPS location."
        );

        return;

    }

    updateStatus("Detecting your current location...");


    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            const accuracy = position.coords.accuracy;

            const userLocation = [
                latitude,
                longitude
            ];


            // Move map to user location

            map.setView(userLocation, 18);


            // Remove previous user marker

            if (userMarker !== null) {

                map.removeLayer(userMarker);

            }


            // Remove previous accuracy circle

            if (accuracyCircle !== null) {

                map.removeLayer(accuracyCircle);

            }


            // Add current user marker

            userMarker = L.marker(userLocation)
                .addTo(map)
                .bindPopup("📍 Your Current Location");


            userMarker.openPopup();


            // Show GPS accuracy

            accuracyCircle = L.circle(
                userLocation,
                {
                    radius: accuracy,

                    color: "#1746a2",

                    fillColor: "#3b82f6",

                    fillOpacity: 0.12
                }
            ).addTo(map);


            // Select current location as starting point

            document.getElementById("start").value =
                "current";


            // Update status

            updateStatus(
                "Your location detected successfully! " +
                "GPS accuracy: approximately " +
                Math.round(accuracy) + " metres."
            );


            console.log("Latitude:", latitude);

            console.log("Longitude:", longitude);

            console.log("Accuracy:", accuracy);

        },


        function(error) {

            let message = "Unable to detect your location.";

            if (error.code === 1) {

                message =
                    "Location permission denied. " +
                    "Please allow location access.";

            } else if (error.code === 2) {

                message =
                    "Your current location is unavailable.";

            } else if (error.code === 3) {

                message =
                    "GPS request timed out. Please try again.";

            }


            updateStatus(message);

            alert(message);

            console.log(error.message);

        },


        {
            enableHighAccuracy: true,

            timeout: 15000,

            maximumAge: 0
        }

    );

}


// =========================================
// 8. FIND ROUTE FUNCTION
// =========================================

function findRoute() {

    const start = document.getElementById(
        "start"
    ).value;


    const destination = document.getElementById(
        "destination"
    ).value;


    if (start === "") {

        alert("Please select your starting point.");

        return;

    }


    if (destination === "") {

        alert("Please select your destination.");

        return;

    }


    if (start === "current" && userMarker === null) {

        alert(
            "Please detect your current location first."
        );

        return;

    }


    updateStatus(
        "Your selection is ready. Actual walking " +
        "route calculation will be added in Step 5."
    );


    alert(
        "Starting Point: " + start +
        "\nDestination: " + destination +
        "\n\nWalking route navigation will be added " +
        "after campus locations and paths are verified."
    );

}


// =========================================
// 9. WEBSITE STARTUP MESSAGE
// =========================================

console.log(
    "LPU Smart Campus Navigator loaded successfully!"
);

console.log(
    "Interactive Leaflet map initialized."
);
