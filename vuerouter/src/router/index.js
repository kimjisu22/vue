import { createRouter, createWebHistory} from 'vue-router'
import { routes } from 'vue-router/auto-routes'
import { setupLayouts } from 'virtual:generated-layouts'


import MainView from '@/components/MainView.vue'
import AboutView from '@/components/AboutView.vue'
import namedRoutes from '@/router/named.js'


// const routes = [
//     { path: '/', component: MainView },
//     { path: '/about', component: AboutView },
//     { path: '/users/:username', component: UserView },
//     { path: '/users/:username/posts/:postId', component:UserPostView},
//     { path: '/user/:id', component: NestedUserView,
//         children: [{
//             path: 'profile', 
//             component: NestedUserProfile
//         }, {
//             path: 'posts',
//             component: NestedUserPost
//         }]
//     },
//     ...namedRoutes]


const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: setupLayouts(routes),
})

export default router