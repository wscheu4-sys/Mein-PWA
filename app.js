const bilder = [

{
    titel: "Frieda ganz neugierig",
    text: "Frieda ist neugierig",
    bild: "Bilder/IMG-20261210-WA0003.jpg"
},


{
    titel: "Frieda beim schlafen",
    text: "Frieda schläft entspannt.",
    bild: "Bilder/IMG-20261210-WA0001.jpg"
}

];

const container = document.getElementById("inhalt");
bilder.forEach(bild => {

    container.innerHTML += `
        <div class="karte">
            <h2>${bild.titel}</h2>
            <img src="${bild.bild}">
            <p>${bild.text}</p>
        </div>
    `;
});

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("service-worker.js");
}
