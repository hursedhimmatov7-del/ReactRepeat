import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Dashboard from './Dashboard';
import Users from './pages/Users';

const App = () => {
    const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard/>,
    children:[
        {
            index:true ,
            element:<Users remote/>
        },
        {
            path:'ReduxSync' ,
            element:<Users/>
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
