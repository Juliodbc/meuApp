import {
  createRouter,
  createWebHistory
} from '@ionic/vue-router'

const routes = [

  {
    path:'/',
    component:() =>
      import('../views/HomePage.vue')
  },

  {
    path:'/tabs',

    component:() =>
      import('../views/TabsPage.vue'),

    children:[

      {
        path:'',
        redirect:'/tabs/tarefas'
      },

      {
        path:'tarefas',

        component:() =>
          import('../views/tarefasPage.vue')
      },

      {
        path:'tarefas/:id',

        component:() =>
          import('../views/DetalhePage.vue')
      },

      {
        path:'perfil',

        component:() =>
          import('../views/PerfilPage.vue')
      }
    ]
  }
]

const router = createRouter({
  history:createWebHistory(
    import.meta.env.BASE_URL
  ),

  routes
})

export default router