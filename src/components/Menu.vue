<template>
  <ul class="nav justify-content-end pe-5">
    <li class="nav-item">
      <router-link class="nav-link active" aria-current="page" to="/">Home</router-link>
    </li>
    <li class="nav-item">
      <router-link class="nav-link" to="/aboutme">About Me</router-link>
    </li>
    <li class="nav-item">
      <router-link class="nav-link" to="/gallery">Gallery</router-link>
    </li>
    <li class="nav-item">
      <router-link class="nav-link" to="/contact">Contact</router-link>
    </li>
  </ul>

</template>

<style>

</style>

<script>
export default {
    name: "Menu"
  }
  </script>