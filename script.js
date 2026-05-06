function hoje() {
    return new Date().toISOString().split("T")[0];
  }
  
  function salvarEntrada() {
    const texto = document.getElementById("texto").value;
    if (!texto) return alert("Escreva algo!");
  
    let entradas = JSON.parse(localStorage.getItem("diario")) || [];
  
    entradas.push({
      data: hoje(),
      texto
    });
  
    localStorage.setItem("diario", JSON.stringify(entradas));
    document.getElementById("texto").value = "";
  
    verificarSequencia();
  }
  
  function verificarSequencia() {
    let entradas = JSON.parse(localStorage.getItem("diario")) || [];
  
    // pegar só datas únicas
    let datas = [...new Set(entradas.map(e => e.data))];
  
    // ordenar
    datas.sort();
  
    let contador = 1;
  
    for (let i = datas.length - 1; i > 0; i--) {
      let atual = new Date(datas[i]);
      let anterior = new Date(datas[i - 1]);
  
      let diff = (atual - anterior) / (1000 * 60 * 60 * 24);
  
      if (diff === 1) {
        contador++;
        if (contador >= 3) {
          document.getElementById("alerta").classList.remove("oculto");
          return;
        }
      } else {
        break;
      }
    }
  }
  
  function verHistorico() {
    const historicoDiv = document.getElementById("historico");
    historicoDiv.innerHTML = "";
  
    let entradas = JSON.parse(localStorage.getItem("diario")) || [];
  
    entradas.reverse().forEach(e => {
      const div = document.createElement("div");
      div.classList.add("card");
  
      div.innerHTML = `
        <strong>${e.data}</strong>
        <p>${e.texto}</p>
      `;
  
      historicoDiv.appendChild(div);
    });
  }
  
  function abrirQuestionario() {
    alert("Questionário:\n\n1. Como você tem se sentido?\n2. Nível de estresse (0-10)?\n3. Dormiu bem?\n4. Algo te preocupando?");
  }
  
  // rodar ao abrir
  verificarSequencia();