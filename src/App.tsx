import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Dashboard from './Dashboard';
import ZustandAsync from './pages/ZustandAsync';
import ZustandSync from './pages/ZustandSync';

const App = () => {
    const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard/>,
    children:[
        {
            index:true ,
            element:<ZustandAsync/>
        },
        {
            path:'ZustandSync' ,
            element:<ZustandSync/>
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
