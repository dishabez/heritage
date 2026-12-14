import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    component: () => import('../views/Layout.vue'),
    redirect: '/heritage',
    children: [
      { path: 'heritage', name: 'Heritage', component: () => import('../views/HeritageList.vue') },
      { path: 'comment', name: 'Comment', component: () => import('../views/CommentAudit.vue') },
      { path: 'users', name: 'Users', component: () => import('../views/StaffList.vue') },
      { path: 'stats', name: 'Stats', component: () => import('../views/Dashboard.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router