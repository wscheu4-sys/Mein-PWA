const bilder = [

{
    titel: "Frieda ganz entspannt",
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

// laden RSS Feed
ladeRSS();

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("service-worker.js");
}

const RSS_URL =
"https://api.rss2json.com/v1/api.json?rss_url=https://www.tagesschau.de/index~rss2.xml";


// RSS laden
async function ladeRSS() {
console.log("ladeRSS gestartet");
    try {

        const response = await fetch(RSS_URL);

        const data = await response.json();

        localStorage.setItem(
            "tagesschau",
            JSON.stringify(data)
        );

        zeigeRSS(data);

    }
    catch(error) {

        const gespeichert =
            localStorage.getItem("tagesschau");

        if (gespeichert) {

            zeigeRSS(
                JSON.parse(gespeichert)
            );
        }
    }
}


// RSS anzeigen
function zeigeRSS(data) {
console.log("zeigeRSS", data);
    const container =
        document.getElementById("rss");

    container.innerHTML = "";

    data.items.slice(0,10)
        .forEach(item => {

            container.innerHTML += `
                <div class="karte">
                    <h3>${item.title}</h3>
                    <p>${item.pubDate}</p>
                </div>
            `;
        });

}

