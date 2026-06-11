<template>
    <AboutMe />
    <Gallery />
    <Contact />
</template>

<script>
import AboutMe from './AboutMe.vue'
import Gallery from './Gallery.vue'
import Contact from './Contact.vue'

export default {
    components: { 
        AboutMe, 
        Gallery, 
        Contact }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
h1 {
  color:#5e548e !important;
  margin: 0.5em!important;
}
.nav{
    background-color: #9f86c0;
}
.nav a:hover {
     color:#c7bfc7 !important;
}
.card-img-top {
    height: 200px;
    object-fit: cover;
}
.card{
    height:100% !important;
}
ul a {
    color: white !important;
}
.btn {
        background-color: #5e548e !important;
        color:white !important;
    }
.btn:hover{
    background-color:#231942 !important;
    color:white;
}
div .links {
    color:white;
    background-color: #5e548e !important;
}
ul{
    list-style: none;
}
section .links li{
    text-decoration: none;
}
h5{
    color:white;
}
section .links a {
    text-decoration: none !important;
}

section .links a:hover {
    color:#b0a8b0 !important;
}

section .links h5{
    font-weight: 700 !important;
    color: #e0b1cb;
}
footer{
    margin:0;
}

footer p{
    margin:0;
    background-color: #9f86c0 !important;  
}
</style>