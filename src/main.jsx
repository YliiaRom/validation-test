import { Suspense } from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './app/router/router'
import { Provider } from 'react-redux'

import { AppInit } from './app/init/AppInit'
import { store } from './app/store/store'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <AppInit />
    <Suspense fallback={<div>Завантаження...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  </Provider>
)
