const bilder = [

{
    titel: "Bilder eines schrecklichen Krieges",
    text: "Mariupol",
    bild: "Bilder/Bild1.jpg"
},


{
    titel: "Bilder eines schrecklichen Krieges",
    text: "Feuer in Kiew",
    bild: "Bilder/Bild2"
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

const RSS_URL =
"https://api.rss2json.com/v1/api.json?rss_url=https://www.tagesschau.de/index~rss2.xml";

// laden RSS Feed
ladeRSS();

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("service-worker.js");
}

// RSS laden
async function ladeRSS() {

    console.log("ladeRSS gestartet");

    try {

        const response = await fetch(RSS_URL);

        console.log("Response erhalten");

        const data = await response.json();

        console.log("JSON erhalten");

        console.log(data);

        zeigeRSS(data);

    }
    catch(error) {

        console.error("FEHLER:", error);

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

