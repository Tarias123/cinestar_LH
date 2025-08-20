const getCines = async () => {
  const res = await fetch("https://oaemdl.es/cinestar_sweb_php/cines");
  // const res = await fetch("http://localhost/cinestar_sweb_php/cines");
  const json = await res.json();

  if (json.success && Array.isArray(json.data)) {
    const contenedor = document.getElementById("contenido-interno");
    contenedor.innerHTML = `<br /><h1>Nuestros Cines</h1><br />`;

    json.data.forEach(c => {
      const html = `
        <div class="contenido-cine">
          <img src="img/cine/${c.id}.1.jpg" width="227" height="170" />
          <div class="datos-cine">
            <h4>${c.RazonSocial}</h4><br />
            <span>${c.Direccion} - ${c.Ciudad}<br /><br />Teléfono: ${c.Telefonos}</span>
          </div>
          <br />
          <a href="cine.html?&id=${c.id}">
            <img src="img/varios/ico-info2.png" width="150" height="40" />
          </a>
        </div>
      `;

      contenedor.innerHTML += html;
    });
  }
}

getCines();
