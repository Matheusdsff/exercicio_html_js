const form = document.querySelector("form");

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const campoAInput = document.getElementById("campoA");
    const campoBInput = document.getElementById("campoB");

    const campoA = parseFloat(campoAInput.value);
    const campoB = parseFloat(campoBInput.value);

    const invalido = `Tente outra vez.`;
    const valido = `A: <b>${campoA}</b> é menor que B: <b>${campoB}</b>`;

    if (campoA >= campoB) {
        const containerFalso = document.querySelector(".invalido");
        containerFalso.innerHTML = invalido;
        containerFalso.style.display = "block";
        document.querySelector(".valido").style.display = "none";
    } else {
        const containerVerdadeiro = document.querySelector(".valido");
        containerVerdadeiro.innerHTML = valido;
        containerVerdadeiro.style.display = "block";
        document.querySelector(".invalido").style.display = "none";
    }
});
