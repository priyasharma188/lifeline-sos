const btn = document.querySelector('.live-location');
const locationDisplay = document.querySelector('#location');

let watchId = null;//trecking control  varible.

btn.addEventListener('click', () => {
  if (watchId === null) {
    startTracking();
  } else {
    stopTracking();
  }
});

function startTracking() {
  if ("geolocation" in navigator) {
    btn.innerText = "Stop SOS Tracking";
    btn.style.backgroundColor = "orange";

    watchId = navigator.geolocation.watchPosition(//location update  some time;
      (position) => {
        const lat = position.coords.latitude;//north-sourth;
        const lon = position.coords.longitude;//wast-west;
        const customMessage = `I needs help! My live location is`;
        const mapLink = `https://www.google.com/maps?q= ${lat},${lon}`;
       const fullMessage = ` ${customMessage} ${mapLink}`;
       const whatsappLink = `https://wa.me/?text=${encodeURIComponent(fullMessage)}`;
       window.open(whatsappLink , '_blank');
        locationDisplay.innerHTML = `
          📍 <strong>Live Location</strong><br>        
          <a href="${mapLink}" target="_blank">Open in Google Maps</a>
        `;
      },
      () => {
        alert("Location access denied");
      },
      { enableHighAccuracy: true }//geolocation opation h ,and this tell browser 'GPS doing use , and location accurate do;
    );
  }  //let browser not supported this feature to exeuted by else part
  else {
    alert("Browser not supported by location");
  }
}

function stopTracking() {
  navigator.geolocation.clearWatch(watchId);
  watchId = null;
  btn.innerText = "Send SOS Location";
  btn.style.backgroundColor = "red";
  locationDisplay.innerHTML = "Tracking band kar di gayi hai.";
}
