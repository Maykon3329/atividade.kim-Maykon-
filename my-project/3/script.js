function calcularSalario() {
    var valorHora = parseFloat(document.getElementById("valorHora").value);
    var horasMes = parseFloat(document.getElementById("horasMes").value);

    if (isNaN(valorHora) || isNaN(horasMes)) {
        document.getElementById("resultado").innerText = "Preencha os valores corretamente.";
        return;
    }

    var salario = valorHora * horasMes;

    document.getElementById("resultado").innerText =
        "Seu salário no mês é R$ " + salario.toFixed(2);
}