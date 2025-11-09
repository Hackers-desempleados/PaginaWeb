const nombres = document.querySelectorAll('.section-nombres li');
const infoBox = document.querySelector('.section-info');

const infoNombres = {
    "Wolframio": {
        img: "fotos/fotoErik.jpg",
        descripcion: "GOAT del joseo, el rapero favorito de tu rapero favorito, calle",
        gustos: "El LOL, el kalimotxo, la fiesta y el bodorrio"
    },
    "Ruterfodio": {
        img: "fotos/fotoMarcos.jpg",
        descripcion: "Tu motorista y técnico de iluminacion de confianza",
        gustos: "Las motos, los coches y la gramola"
    },
    "Hashio": {
        img: "fotos/fotoGabriel.jpg",
        descripcion: "Intento de programador",
        gustos: "Cafeína y sucedeaneos"
    },
    "OGanesón": {
        img: "fotos/fotoKevin.png",
        descripcion: "nobody, nowhere, non chalant",
        gustos: "gatos, arehucas red bull enjoyer cripto y la noche"
    },
    "Cryptonio": {
        img: "fotos/fotoEfren.jpg",
        descripcion: "El medio jefe de la empresa, imagina que pone cosas buenas aqui para que no me caiga el pelo",
        gustos: "Sus becarios <3"
    }
};

// Click en los nombres para mostrar info
nombres.forEach(nombre => {
    nombre.addEventListener('click', () => {
        nombres.forEach(n => n.classList.remove('active'));
        nombre.classList.add('active');

        const info = infoNombres[nombre.textContent];
        infoBox.innerHTML = `
            <div class="info-contenedor">
                <div class="info-imagen">
                    <img src="${info.img}" alt="${nombre.textContent}">
                </div>
                <div class="info-datos">
                    <p><strong>Nombre:</strong> ${nombre.textContent}</p>
                    <p><strong>Descripción:</strong> ${info.descripcion}</p>
                    <p><strong>Gustos:</strong> ${info.gustos}</p>
                </div>
            </div>
        `;
    });
});

// Confeti en cualquier parte de la página
document.addEventListener('click', (event) => {
    confetti({
        particleCount: 120,
        spread: 70,
        startVelocity: 45,
        origin: {
            x: event.clientX / window.innerWidth,
            y: event.clientY / window.innerHeight
        },
        colors: ['#00ff0d', '#ff00f2', '#ffee00', '#00e5ff', '#ff7b00']
    });
});

// Cada 10 segundos (10000 ms) la pantalla parpadea
setInterval(() => {
  const flash = document.getElementById('flash-overlay');
  const img = document.getElementById('flash-image');

   const imagenes = [
    "fotos/bebe.jpeg",
    "fotos/perrolobotomia.jpg",
    "fotos/cruzzi.jpg",
    "fotos/mariovaquerizo.jpg",
    "fotos/xixauxis.jpg",
    "fotos/mellado.jpg",
    "fotos/fidel.jpg",
    "fotos/hola.jpg",
    "fotos/huh.jpg",
    "fotos/ibai.jpeg",
    "fotos/jacome.png"
  ];

   // 🧠 Elige una imagen aleatoria
  const randomIndex = Math.floor(Math.random() * imagenes.length);
  img.src = imagenes[randomIndex];

  // Asegura que las dimensiones estén actualizadas
  const imgWidth = img.offsetWidth;
  const imgHeight = img.offsetHeight;

  // Calcula límites seguros (sin salirse de pantalla)
  const maxX = window.innerWidth - imgWidth - 10;  // margen derecho
  const maxY = window.innerHeight - imgHeight - 10; // margen inferior

  // Posiciones aleatorias dentro de esos límites
  const x = Math.random() * maxX + 5;  // +5 px de margen izquierdo
  const y = Math.random() * maxY + 5;  // +5 px de margen superior

  // Aplica las nuevas coordenadas
  img.style.left = `${x}px`;
  img.style.top = `${y}px`;

  // Flash + aparición
  flash.style.opacity = 1;
  img.style.opacity = 1;

  // Oculta después de 500 ms
  setTimeout(() => {
    flash.style.opacity = 0;
    img.style.opacity = 0;
  }, 500);
}, 10000);


