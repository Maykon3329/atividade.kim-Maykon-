function somar() {
    var n1 = parseFloat(document.getElementById("num1").value);
    var n2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").innerText = "Digite valores válidos.";
        return;
    }

    var soma = n1 + n2;

    document.getElementById("resultado").innerText =
        "Resultado: " + soma;
}