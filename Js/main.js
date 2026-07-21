function Ftabs(evt, Name) {

    let i, tabcontent, tablinks;

    // Captura los elementos con la clase y los oculta
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    document.getElementById(Name).style.display = "block";
    evt.currentTarget.className += " active";
}

    // Abre el tab "Home" por defecto al cargar la página
    document.addEventListener("DOMContentLoaded", function () {
        document.querySelector(".tablinks").click();
});
