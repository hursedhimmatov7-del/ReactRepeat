import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Dashboard from './Dashboard';
import AtomAsync from './pages/AtomAsync';
import AtomSync from './pages/AtomSync';

const App = () => {
    const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard/>,
    children:[
        {
            index:true ,
            element:<AtomAsync/>
        },
        {
            path:'AtomSync' ,
            element:<AtomSync/>
        },
    ]
  },
]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
