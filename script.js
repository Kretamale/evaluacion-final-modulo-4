class AdministradorUsuarios {
  constructor() {
    this.url = "https://jsonplaceholder.typicode.com/users";
    this.usuarios = [];

    this.obtenerDatos();
  }

  obtenerDatos() {
    const xhr = new XMLHttpRequest();

    xhr.open("GET", this.url, true);

    xhr.onload = () => {
      if (xhr.status === 200) {
        this.usuarios = JSON.parse(xhr.responseText);
        console.log("Datos cargados correctamente:", this.usuarios);
        mostrarMensajeInicial();
      } else {
        console.error("Error al obtener los datos");
      }
    };

    xhr.onerror = () => {
      console.error("Error de conexión con la API");
    };

    xhr.send();
  }

  listarNombres() {
    console.log("Lista de nombres de usuarios:");

    const nombres = this.usuarios.map(usuario => usuario.name);
    console.log(nombres);

    mostrarLista("Lista de usuarios", nombres);
  }

  buscarInfoBasica() {
    const nombre = prompt("Ingrese el nombre del usuario:");
    const usuario = this.buscarUsuarioPorNombre(nombre);

    if (!usuario) return;

    console.log("Información básica:");
    console.log({
      username: usuario.username,
      email: usuario.email
    });

    mostrarTarjeta("Información básica", `
      <p><strong>Nombre:</strong> ${usuario.name}</p>
      <p><strong>Username:</strong> ${usuario.username}</p>
      <p><strong>Correo:</strong> ${usuario.email}</p>
    `);
  }

  buscarDireccion() {
    const nombre = prompt("Ingrese el nombre del usuario:");
    const usuario = this.buscarUsuarioPorNombre(nombre);

    if (!usuario) return;

    console.log("Dirección del usuario:");
    console.log(usuario.address);

    mostrarTarjeta("Dirección del usuario", `
      <p><strong>Nombre:</strong> ${usuario.name}</p>
      <p><strong>Calle:</strong> ${usuario.address.street}</p>
      <p><strong>Suite:</strong> ${usuario.address.suite}</p>
      <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
      <p><strong>Código postal:</strong> ${usuario.address.zipcode}</p>
      <p><strong>Latitud:</strong> ${usuario.address.geo.lat}</p>
      <p><strong>Longitud:</strong> ${usuario.address.geo.lng}</p>
    `);
  }

  buscarInfoAvanzada() {
    const nombre = prompt("Ingrese el nombre del usuario:");
    const usuario = this.buscarUsuarioPorNombre(nombre);

    if (!usuario) return;

    console.log("Información avanzada:");
    console.log({
      phone: usuario.phone,
      website: usuario.website,
      company: usuario.company
    });

    mostrarTarjeta("Información avanzada", `
      <p><strong>Nombre:</strong> ${usuario.name}</p>
      <p><strong>Teléfono:</strong> ${usuario.phone}</p>
      <p><strong>Sitio web:</strong> ${usuario.website}</p>
      <p><strong>Compañía:</strong> ${usuario.company.name}</p>
      <p><strong>Frase:</strong> ${usuario.company.catchPhrase}</p>
      <p><strong>Negocio:</strong> ${usuario.company.bs}</p>
    `);
  }

  listarCompanias() {
    console.log("Compañías y catchPhrase:");

    const companias = this.usuarios.map(usuario => {
      return `${usuario.company.name} - ${usuario.company.catchPhrase}`;
    });

    console.log(companias);

    mostrarLista("Compañías y frases", companias);
  }

  listarNombresOrdenados() {
    console.log("Nombres ordenados alfabéticamente:");

    const nombresOrdenados = this.usuarios
      .map(usuario => usuario.name)
      .sort();

    console.log(nombresOrdenados);

    mostrarLista("Usuarios ordenados alfabéticamente", nombresOrdenados);
  }

  buscarUsuarioPorNombre(nombre) {
    if (!nombre) {
      alert("Debe ingresar un nombre.");
      return null;
    }

    const usuario = this.usuarios.find(user =>
      user.name.toLowerCase() === nombre.toLowerCase()
    );

    if (!usuario) {
      alert("Usuario no encontrado. Revisa el nombre e intenta nuevamente.");
      return null;
    }

    return usuario;
  }
}

const resultado = document.getElementById("resultado");

function mostrarMensajeInicial() {
  resultado.innerHTML = `
    <p>
      Datos cargados correctamente desde la API.
      Ya puedes utilizar los botones del panel de acciones.
    </p>
  `;
}

function mostrarLista(titulo, elementos) {
  let html = `<h3>${titulo}</h3><ul class="lista">`;

  elementos.forEach(elemento => {
    html += `<li>${elemento}</li>`;
  });

  html += "</ul>";

  resultado.innerHTML = html;
}

function mostrarTarjeta(titulo, contenido) {
  resultado.innerHTML = `
    <div class="tarjeta-info">
      <h3>${titulo}</h3>
      ${contenido}
    </div>
  `;
}

const administrador = new AdministradorUsuarios();

document.getElementById("btnListarNombres").addEventListener("click", () => {
  administrador.listarNombres();
});

document.getElementById("btnInfoBasica").addEventListener("click", () => {
  administrador.buscarInfoBasica();
});

document.getElementById("btnDireccion").addEventListener("click", () => {
  administrador.buscarDireccion();
});

document.getElementById("btnInfoAvanzada").addEventListener("click", () => {
  administrador.buscarInfoAvanzada();
});

document.getElementById("btnCompanias").addEventListener("click", () => {
  administrador.listarCompanias();
});

document.getElementById("btnOrdenados").addEventListener("click", () => {
  administrador.listarNombresOrdenados();
});