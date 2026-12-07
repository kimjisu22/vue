/**
 * router/index.ts
 *
 * Automatic routes for ./src/pages/*.vue
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'
 import { setupLayouts } from 'virtual:generated-layouts'
import LoginAccount from '@/pages/LoginAccount.vue'
import RegisterAccount from '@/pages/RegisterAccount.vue'
//import axios form 'axios'

// 지정된 라우팅을 추가
// 나중에 주석처리할것
routes.push(...[
  {path: '/login', component: LoginAccount},
  {path: '/signup', component: RegisterAccount}
])
//

//axios.interceptors.response.use(
  //response => {
    //return response
  //},
  //error => {
    //if(error.status == 401) {
      //router.push({path: '/login'})
    //}
    //return Promise.reject(error)
  //}
//)
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: setupLayouts(routes),
})

export default router
