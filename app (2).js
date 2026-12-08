let position=null;
const $=id=>document.getElementById(id);
$('locate').addEventListener('click',()=>{
 if(!navigator.geolocation){$('gpsStatus').textContent="La géolocalisation n’est pas prise en charge par cet appareil.";return;}
 $('gpsStatus').textContent="Recherche de votre position…";
 navigator.geolocation.getCurrentPosition(p=>{
  position={lat:p.coords.latitude,lon:p.coords.longitude};
  $('gpsStatus').textContent="Position récupérée. Vérifiez qu’elle correspond à votre emplacement.";
  $('coords').hidden=false;$('coords').textContent=`Latitude : ${position.lat.toFixed(6)} • Longitude : ${position.lon.toFixed(6)}`;
  $('mapLink').href=`https://www.openstreetmap.org/?mlat=${position.lat}&mlon=${position.lon}#map=16/${position.lat}/${position.lon}`;
  $('mapLink').classList.remove('disabled');$('share').disabled=false;
 },e=>{$('gpsStatus').textContent="Position indisponible. Autorisez la localisation et vérifiez que le site utilise HTTPS.";},{enableHighAccuracy:true,timeout:15000,maximumAge:0});
});
function locationText(){return position?`Ma position : https://www.google.com/maps?q=${position.lat},${position.lon}`:"Je n’ai pas encore pu récupérer ma position GPS."}
$('share').addEventListener('click',async()=>{
 const msg=`ALERTE — J’ai besoin d’aide. ${locationText()}`;
 if(navigator.share){try{await navigator.share({title:"Alerte BÉNIN SOS",text:msg});}catch(e){}}
 else if(navigator.clipboard){await navigator.clipboard.writeText(msg);$('gpsStatus').textContent="Message copié. Collez-le dans votre application de messagerie.";}
 else {prompt("Copiez ce message :",msg);}
});
$('whatsapp').addEventListener('click',()=>{
 const phone=$('phone').value.replace(/\D/g,'');
 const msg=encodeURIComponent(`ALERTE — J’ai besoin d’aide. ${locationText()}`);
 const url=phone?`https://wa.me/${phone}?text=${msg}`:`https://wa.me/?text=${msg}`;
 window.open(url,"_blank","noopener");
});
$('route').addEventListener('click',()=>{
 const dest=$('destination').value.trim();
 if(!dest){$('routeNote').textContent="Saisissez une destination pour ouvrir l’itinéraire.";return;}
 const origin=position?`${position.lat},${position.lon}`:"";
 const url=`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}${origin?`&origin=${encodeURIComponent(origin)}`:""}&travelmode=driving`;
 window.open(url,"_blank","noopener");
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
