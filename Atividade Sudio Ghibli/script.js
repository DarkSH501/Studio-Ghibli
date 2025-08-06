const imagens = {
  "castle in the sky": "imagens/Castelo do ceu.jpg",
  "grave of the fireflies": "imagens/grave of the fireflies.jpg",
  "my neighbor totoro": "imagens/totoro.jpg",
  "kiki's delivery service": "imagens/Kiki.jpg",
  "only yesterday": "imagens/only.jpg",
  "porco rosso": "imagens/porco russo.jpg",
  "pom poko": "imagens/pom ponko.jpg",
  "whisper of the heart": "imagens/heart.jpg",
  "princess mononoke": "imagens/princesa.jpg",
  "my neighbors the yamadas": "imagens/os yamadas.jpg",
  "spirited away": "imagens/viagem.jpg",
  "the cat returns": "imagens/gatos.jpg",
  "howl's moving castle": "imagens/how.jpg",
  "tales from earthsea": "imagens/contes.jpg",
  "ponyo": "imagens/ponyo.jpg",
  "arrietty": "",
  "from up on poppy hill": "",
  "the wind rises": "",
  "the tale of the princess kaguya": "",
  "when marnie was there": ""
};


document.getElementById("buscar").addEventListener("click", () => {
  const titulo = document.getElementById("titulo").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");

  if (!titulo) {
    resultado.innerHTML = "Digite um nome de filme.";
    return;
  }

  resultado.innerHTML = "Buscando...";

  fetch("https://ghibliapi.vercel.app/films")
    .then(res => {
      if (!res.ok) {
        throw new Error("Erro ao buscar filmes.");
      }
      return res.json();
    })
    .then(filmes => {
      // Busca por título contendo o texto digitado (case insensitive)
      const filme = filmes.find(f => f.title.toLowerCase().includes(titulo));

      if (!filme) {
        resultado.innerHTML = `<p style="color:LightPink;">Filme não encontrado.</p>`;
        return;
      }

      const urlImagem = imagens[filme.title.toLowerCase()] || "";

      resultado.innerHTML = `
        <h3>${filme.title} (${filme.release_date})</h3>
        ${urlImagem ? `<img src="${urlImagem}" alt="${filme.title}" style="width:200px; margin-bottom:10px;">` : ""}
        <p><strong>Diretor:</strong> ${filme.director}</p>
        <p><strong>Descrição:</strong> ${filme.description}</p>
        <p><strong>Duração:</strong> ${filme.running_time} minutos</p>
        <p><strong>Score:</strong> ${filme.rt_score}</p>
      `;
    })
    .catch(error => {
      resultado.innerHTML = `<p style="color:LightCoral;">Erro: ${error.message}</p>`;
    });
});
