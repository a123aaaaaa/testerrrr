navigator.geolocation.getCurrentPosition(
  (pos) => {
    console.log(pos.coords.latitude);
    console.log(pos.coords.longitude);
  },
  (err) => {
    console.log("Lokasi ditolak");
  }
);

async function startCamera() {
  try{
    const stream = await navigator.mediaDevices.getUserMedia({
      video:true
    });

    document.getElementById("kamera").srcObject = stream;

  } catch(err){
    console.log("Kamera ditolak");
  }
}

startCamera();
