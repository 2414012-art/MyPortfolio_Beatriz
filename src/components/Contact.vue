<template>
    <section id="contact">
        <div class="container contact">
            <h1 class="text-center p-5 fw-bold">Contacto</h1>
            <div class="p-3">
                <label for="inputname" class="form-label fw-semibold">Nombre</label>
                    <input type="name" id="inputname" class="form-control" aria-describedby="nameBlock">
            </div>
            <div class="p-3">
                <label for="inputname" class="form-label fw-semibold">Email</label>
                    <input type="email" id="inputemail" class="form-control" aria-describedby="emailBlock">
            </div>
            <div class="p-3">
                <label for="inputname" class="form-label fw-semibold">Mensaje</label>
                    <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
            </div>
            <div class="p-3">
                <button type="submit" class="btn mb-3">Enviar mensaje</button>
            </div>
        </div>
    </section>
    <section class="links bg-primary-subtle mt-4 pt-4 pb-4">
       <div class="container text-center links">
            <div class="row align-items-start">
                <div class="col">
                    <h5 class="text-start pt-4 ">About us</h5>
                    <p class="text-start">Soy estudiante de quinto cuatrimestre de la carrera de Entornos Virtuales y Negocios Digitales en la Universidad Tecnológica de la Riviera Maya.</p>
                </div>
                <div class="col">
                    <h5 class="text-start pt-4">Quick Links</h5>
                    <ul class="text-start quick-links p-0">
                    <li> <a href="/">Home</a></li>
                    <li> <a href="/aboutme"> About me</a></li>
                    <li> <a href="/gallery">Gallery</a></li>
                    <li> <a href="/contact">Contact</a></li>
                    </ul>
                </div>
                <div class="col">
                    <h5 class="text-start pt-4">Contact</h5>
                    <p class="text-start"><strong>Email: </strong>2414012@utrivieramaya.edu.mx</p>
                    <p class="text-start"><strong>Phone: </strong>(984) 215 5990</p>
                    <p class="text-start"><strong>Address: </strong>Playa del Carmen, MX</p>
                </div>
            </div>
       </div>
      </section> 
       <footer class="bg-secondary-subtle">
            <p class="text-center">@2025 By Beatriz Carlin. All rights reserved.</p>
       </footer> 
</template>

<style>
    
</style>
<script>
export default {
    name: "Contact"
  }
  </script>