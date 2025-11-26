// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "I saw her in the rightest way", time: 8 },
  { text: "Looking like by itself :)", time: 11 },
  { text: "Looking like by itself :)", time: 13 },
  { text: "Laughing while she hit her pen", time: 18 },
  { text: "And coughed", time: 21 },
  { text: "And coughed", time: 23 },
  { text: "And then she came up to my knees", time: 28 },
  { text: "Begging baby would you please", time: 33 },
  { text: "Do the things you said you’d do", time: 38.5 },
  { text: "To me", time: 38.6 },
  { text: "To me", time: 43},
  { text: "Oh, won’t you kiss me on the mouth", time: 46 },
  { text: "And love me like a sailor", time: 49 },
  { text: "And when you get a taste", time: 51 },
  { text: "can you tell me what’s my flavor?", time: 54 },
  { text: "I don’t believe in God", time: 55.8 },
  { text: "But I believe that you’re my savior", time: 58 },
  { text: "My mom says that she’s worried ", time: 60.8 },
  { text: "But I’m covered in His favor", time: 63.5 },
  { text: "And when we're getting dirty", time: 66 },
  { text: "I forget all that is wrong", time: 69 },
  { text: "I sleep so I can see you", time: 71 },
  { text: "Cause I hate to wait so long", time: 74 },
  { text: "I sleep so I can see you ", time: 77 },
  { text: "And I hate to wait so long", time: 77.5 },
  { text: "Seneler önceki bir mesajın", time: 83 },
  { text: "hayatımı bu denli değiştireceğini tahmin bile edemezdim", time: 89 },
  { text: "benim için her zaman bir iyi ki oldun", time: 95 },
  { text: "birlikte yaşadığımız anılar paha biçilemez", time: 101 },
  { text: "iyi ki varsın, iyi ki tanışmışız", time: 107 },
  { text: "sen bu dünyadaki çiçeklerin en güzelisin.", time: 111 },

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);