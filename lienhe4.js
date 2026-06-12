// MENU MOBILE
const navToggle = document.querySelector(".nav-toggle");

const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// MAP
document.addEventListener("DOMContentLoaded", function () {

    // Tọa độ gần Tháp Rùa
    const lat = 21.028735;
    const lng = 105.852238;

    // Tạo map
    const map = L.map('map').setView([lat, lng], 18);

    // Google Map style
    L.tileLayer(
        'https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
        {
            maxZoom:20,
            subdomains:['mt0','mt1','mt2','mt3']
        }
    ).addTo(map);

    // Marker đỏ
    const redIcon = L.icon({

        iconUrl:
        'https://maps.google.com/mapfiles/ms/icons/red-dot.png',

        iconSize:[45,45],

        iconAnchor:[22,45],

        popupAnchor:[0,-40]

    });

    // Marker
    const marker = L.marker([lat, lng], {
        icon:redIcon
    }).addTo(map);

    // Popup
    marker.bindPopup(`

        <div style="
            text-align:center;
            min-width:220px;
            font-family:Montserrat;
        ">

            <h2 style="
                color:#0f4d3f;
                margin-bottom:10px;
            ">
                🍃 Bếp Xanh Garden
            </h2>

            <p>
                Nhà hàng chay Hà Nội
            </p>

            <p>
                📍 Cạnh Tháp Rùa
            </p>

            <p style="
                color:#d32f2f;
                font-weight:bold;
                margin-top:10px;
            ">
                📞 028.2212.9947
            </p>

            <a
                href="https://www.google.com/maps?q=21.028735,105.852238"
                target="_blank"
                style="
                    display:inline-block;
                    margin-top:12px;
                    padding:10px 18px;
                    background:#0f4d3f;
                    color:white;
                    border-radius:30px;
                    text-decoration:none;
                "
            >
                Mở Google Maps
            </a>

        </div>

    `).openPopup();

    // Click map -> mở Google Maps
    map.on('click', function () {

        window.open(
            'https://www.google.com/maps?q=21.028735,105.852238',
            '_blank'
        );

    });

});