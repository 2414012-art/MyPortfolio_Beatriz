<template>
    <section>
    <div>
      <h1 class="text-center pt-4 fw-bold">Bienvenidos a mi portafolio</h1>
      <p class="text-center fs-4">Licenciatura en Ingeniería de Tecnologías de la Información</p>
    </div>
  </section>
    <section id="aboutme">
        <div class="container text-center p-5">
            <div class="row align-items-start justify-content-center gap-4">
                <div class="col-md-4">
                    <img src="/src/images/foto.jpeg" class="img-fluid rounded pb-2" alt="mi-fotografia">
                </div>
                <div class="col-md-6">
                    <h1 class="fw-bold">Sobre mí</h1>
                    <p class="text-start">Tengo 19 años y estoy cursando el quinto cuatrimestre de la carrera
                        de Entornos Virtuales y Negocios Digitales en la Universidad 
                        Tecnológica de la Riviera Maya.
                        <br>
                        Mis asignaturas preferidas son el diseño web y la animación porque tengo más libertad creativa al momento de trabajar en los proyectos y puedo agregarles color y elementos gráficos que hagan que se vean atractivos visualmente.
                    </p>
                </div>
            </div>
        </div>
        </section>
</template>

<script>
  export default {
    name: "AboutMe"
  }
</script>