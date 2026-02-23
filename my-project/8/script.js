function calcular() {
    var raio = parseFloat(document.getElementById("raio").value);

    if (isNaN(raio)) {
        document.getElementById("resultado").innerText = "Digite um valor válido.";
        return;
    }

    var area = Math.PI * Math.pow(raio, 2);

    document.getElementById("resultado").innerText =
        "Área do círculo: " + area.toFixed(2);
}