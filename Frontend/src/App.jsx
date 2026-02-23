import { RouterProvider } from 'react-router'
import { ApiProvider } from './features/auth/api.context'
import { router } from './app.routes'

const App = () => {
  return (
    <ApiProvider>
      <RouterProvider router={ router } />
    </ApiProvider>
  )
}

export default App
