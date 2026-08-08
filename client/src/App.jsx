import { RouterProvider } from 'react-router-dom'
import { ShowcaseProvider } from './context/ShowcaseContext'
import { router } from './routes/router'

const App = () => {
  return (
    <ShowcaseProvider>
      <RouterProvider router={router} />
    </ShowcaseProvider>
  )
}

export default App
