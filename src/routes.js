import { createRouter, createWebHistory } from "vue-router";
import Menu from './components/Menu.vue';
import Home from './components/Home.vue';
import AboutMe from './components/AboutMe.vue';
import Gallery from './components/Gallery.vue';
import Contact from './components/Contact.vue';

const routes = [

    {
        path:"/", component:Home
    },
    {
        path:"/aboutme", component:AboutMe
    },
    {
        path:"/gallery", component:Gallery
    },
    {
        path: "/contact", component:Contact
    }
]

const router = createRouter({
    history:createWebHistory(),
    routes:routes
});

export default router;