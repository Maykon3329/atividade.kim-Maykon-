function calcular() {
    var lado = parseFloat(document.getElementById("lado").value);

    if (isNaN(lado)) {
        document.getElementById("resultado").innerText = "Digite um valor válido.";
        return;
    }

    var area = lado * lado;
    var dobro = area * 2;

    document.getElementById("resultado").innerText =
        "Área: " + area + 
        " | Dobro da área: " + dobro;
}