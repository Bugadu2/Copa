import { createRouter, createWebHistory } from '@ionic/vue-router'

import LoginPage from '@/views/LoginPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import ResetPasswordPage from '@/views/ResetPasswordPage.vue'
import TabsPage from '@/views/TabsPage.vue'

import Tab1Page from '@/views/Tab1Page.vue'
import CollectedPage from '@/views/CollectedPage.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import AchievementsPage from '@/views/AchievementsPage.vue'
import StatisticsPage from '@/views/StatisticsPage.vue'

import { useAuth } from '@/composables/useAuth'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },

  {
    path: '/login',
    component: LoginPage
  },

  {
    path: '/register',
    component: RegisterPage
  },

  {
    path: '/reset',
    component: ResetPasswordPage
  },

  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/tab1'
      },

      {
        path: 'tab1',
        component: Tab1Page
      },

      {
        path: 'collected',
        component: CollectedPage
      },

      {
        path: 'profile',
        component: ProfilePage
      },
      {
        path: 'about',
        component: AboutPage
      },
      {
        path: 'achievements',
        component: AchievementsPage
      },
      {
        path: 'statistics',
        component: StatisticsPage
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

const { user } = useAuth()

router.beforeEach((to, from, next) => {
  const publicPaths = ['/login', '/register', '/reset']

  if (to.path.startsWith('/tabs') && !user.value) {
    return next('/login')
  }

  if (to.path === '/login' && user.value) {
    return next('/tabs/tab1')
  }

  if (publicPaths.includes(to.path) || to.path.startsWith('/tabs')) {
    return next()
  }

  return next()
})

export default router
