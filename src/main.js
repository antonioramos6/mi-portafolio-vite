import './style.less' 

document.querySelector('#app').innerHTML = `
  <h1>Mi Portafolio con Vite y LESS</h1>
  
  <div class="card">
    <h2>Acerca de mí</h2>
    <p>Desarrollador web con enfoque en frontend.</p>
  </div>
  
  <section id="proyectos">
    <h2>Proyectos</h2>
    <div class="card">
      <p>Proyecto 1: E-commerce.</p>
    </div>
  </section>
`
setupCounter(document.querySelector('#counter'))
