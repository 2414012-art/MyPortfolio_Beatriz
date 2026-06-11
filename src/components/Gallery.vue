<template>
    <section>
        <h1 class="text-center fw-bold">Galería de Proyectos</h1>
        <div class="container">
            <div class="row row-cols-1 row-cols-md-3 g-4">
            <div class="col">
                <div class="card">
                <img src="/src/images/gir.png" class="card-img-top" alt="gir">
                <div class="card-body">
                    <h5 class="card-title">Animación 2D</h5>
                    <p class="card-text">Esta es una animación realizada en 2D en el programa de Blender usando la técnica de huesos.</p>
                </div>
                </div>
            </div>
            <div class="col">
                <div class="card">
                <img src="/src/images/carrito.png" class="card-img-top" alt="carrito">
                <div class="card-body">
                    <h5 class="card-title">Carrito de compras</h5>
                    <p class="card-text">Este fue un sitio web que funciona como carrito de compras usando los métodos get,php y post.php para recibir los datos.</p>
                </div>
                </div>
            </div>
            <div class="col">
                <div class="card">
                <img src="/src/images/ar.png" class="card-img-top" alt="aviontarget">
                <div class="card-body">
                    <h5 class="card-title">Target</h5>
                    <p class="card-text">Este es un target creado para la materia de Realidad Aumentada con las herramientas de Vuforia y Unity.</p>
                </div>
                </div>
            </div>
            <div class="col">
                <div class="card">
                <img src="/src/images/vocary.png" class="card-img-top" alt="vocary">
                <div class="card-body">
                    <h5 class="card-title">Vocary</h5>
                    <p class="card-text">Trabajé en equipo para realizar el prototipo de un sitio web llamado Vocary, el cual consiste buscador de universidades en Playa del Carmen.</p>
                </div>
                </div>
            </div>
            <div class="col">
                <div class="card">
                <img src="/src/images/kirby.png" class="card-img-top" alt="kirby">
                <div class="card-body">
                    <h5 class="card-title">Animación cuadro por cuadro</h5>
                    <p class="card-text">Realicé en equipo una animación cuadro por cuadro de Kirby, en total fueron 60 dibujos.</p>
                </div>
                </div>
            </div>
            <div class="col">
                <div class="card">
                <img src="/src/images/unity.png" class="card-img-top" alt="Polycam">
                <div class="card-body">
                    <h5 class="card-title">Polycam</h5>
                    <p class="card-text">Para la materia de Realidad Virtual instalé el plugin de Google Cardboard en Unity, usé la app de Polycam para escanear 3 objetos y los añadí a</p>
                </div>
                </div>
            </div>
        </div>
    </div>
    </section>
</template>
<script>
export default {
    name: "Gallery"
  }
  </script>