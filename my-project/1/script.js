function converter() {
    var metros = parseFloat(document.getElementById("metros").value);

    if (isNaN(metros)) {
        document.getElementById("resultado").innerText = "Digite um valor válido.";
        return;
    }

    var centimetros = metros * 100;

    document.getElementById("resultado").innerText =
        centimetros + " cm";
}