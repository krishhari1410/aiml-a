import WithIndex from "./listandkey/WithIndex";
import WithId from "./listandkey/WithId";
import Form from "./forms/Form";
import Registration from "./forms/Registration";
import Use from "./useeffect/Use";
import Update from "./useeffect/Update";
import Fetch from "./Fetch";
import Route from "./router/Route";
import Home from "./router/Home";
import About from "./router/About";
import Error from "./router/Error";
import {createBrowserRouter,RouterProvider} from "react-router-dom"

const aimlc=createBrowserRouter([
  {
    path:"/",
    element:<Route/>,
    errorElement:<Error/>
  },
  {
    path:"/home",
    element:<Home/>
  },
  {
    path:"/about",
    element:<About/>
  }
])
function App() {
  return (
    <>
 <RouterProvider router={aimlc}/>
    </>
      );
}

export default App;
