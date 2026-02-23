function converter() {
    var f = parseFloat(document.getElementById("fahrenheit").value);

    if (isNaN(f)) {
        document.getElementById("resultado").innerText = "Digite um valor válido.";
        return;
    }

    var c = (5 * (f - 32)) / 9;

    document.getElementById("resultado").innerText =
        "Temperatura em Celsius: " + c.toFixed(2) + " °C";
}