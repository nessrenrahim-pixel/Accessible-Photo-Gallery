
function upDate(previewPic) {

    console.log("Mouse or keyboard focus detected!");

    console.log("Image Alt:", previewPic.alt);
    console.log("Image Source:", previewPic.src);

    document.getElementById("image").innerHTML =
        previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}


function undo() {

    console.log("Mouse left or keyboard focus lost!");

    document.getElementById("image").style.backgroundImage =
        "url('')";

    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}


function addTabIndex() {

    console.log("Page loaded successfully!");

    var figures = document.querySelectorAll("figure");

    for (var i = 0; i < figures.length; i++) {

        figures[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to figure:", i);
    }
}


window.addEventListener("load", addTabIndex);
