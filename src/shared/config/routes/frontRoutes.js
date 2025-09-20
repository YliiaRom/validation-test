import LoginPage from '@/pages/LoginPage'
import { roles } from '../roles'

export const frontRoutes = {
  pages: {
    // НазваСторінки: {
    //   path: 'шлях_у_роутері',
    //   navigationPath: 'шлях_для_програмної_навігації',
    //   meta: {
    //     title: 'заголовок_сторінки',
    //     isInMenu: чи треба у головному мені відповідний пункт,
    //     requireAuth: чи потребує авторизації,
    //     roles: [перелік ролей користувачів, які мають доступ],
    //   },
    // },
    HomePage: {
      path: '',
      navigationPath: '/',
      meta: {
        title: 'Головна',
        isInMenu: true,
        requireAuth: false,
      },
    },
    RegisterPage: {
      path: 'register',
      navigationPath: '/register',
      meta: {
        title: 'Register Page',
        isInMenu: true,
        requireAuth: false,
      },
    },
    TestFormUsersList: {
      path: 'test_list',
      navigationPath: '/test_list',
      meta: {
        title: 'Test users list Page',
        isInMenu: true,
        requireAuth: false,
      },
    },
    LoginPage: {
      path: 'login',
      navigationPath: '/login',
      meta: {
        title: 'Login Page',
        isInMenu: false,
        requireAuth: false,
      },
    },
    UsersPage: {
      path: 'users',
      navigationPath: '/users',
      meta: {
        title: 'Users page',
        isInMenu: true,
        requireAuth: true,
        roles: [roles.admin],
      },
    },
    UserEditPage: {
      path: 'users/edit/:id',
      navigationPath: (id) => `/users/edit/${id ?? ''}`,
      meta: {
        title: 'Редагування користувача',
        isInMenu: false,
        requireAuth: true,
        roles: [roles.admin],
      },
    },

    NotFoundPage: {
      path: '*',
      meta: {
        title: 'Not Found',
        isInMenu: false,
        requireAuth: false,
      },
    },
    ForbiddenPage: {
      path: 'forbidden',
      navigationPath: '/forbidden',
      meta: {
        title: 'Forbidden',
        isInMenu: false,
        requireAuth: false,
      },
    },
  },
}

export function getPagesObjectList() {
  const pagesList = Object.keys(frontRoutes.pages)
  return pagesList.map((page) => frontRoutes.pages[page])
}
