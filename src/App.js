import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Notfound from './Pages/Notfound/Notfound'

const App = () => {

const root =createBrowserRouter([
  {path:'',element:<Home/>},
  {path:'*',element:<Notfound/>}
])





  return <RouterProvider router={root} />

}

export default App