function onClickFunction() {
    var papier = document.getElementsByName("papier");
    var liczbaKopii = document.getElementById("inputNumer").value;
    var zdjecie = document.getElementById("inputObraz").value;
    var prawyDiv = document.getElementById("sekcjaPrawa")
    for (var i = 0; i < papier.length; i++) {
        if (papier[i].checked) {
            var typPapieru = papier[i].value
        }
    }
        var img = document.createElement("img");
        img.src = zdjecie;

        var liczbaKopiiHtml = document.createElement("p");
        liczbaKopiiHtml.innerHTML = "liczba kopii: " + liczbaKopii;


    if (typPapieru == "mat") {
        var wynik = liczbaKopii * 2
    }
    if (typPapieru == "blsz") {
        var wynik = liczbaKopii * 1.5
    }
        var wynikHtml = document.createElement("p");
        wynikHtml.innerHTML = wynik;

    prawyDiv.appendChild(liczbaKopiiHtml);
    prawyDiv.appendChild(wynikHtml);
    prawyDiv.appendChild(img);
}