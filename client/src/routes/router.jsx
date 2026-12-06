import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Mainlayouts from "../layouts/Mainlayouts";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
   element:<Mainlayouts/>,
    children:[
        {
            index:true,
            element:<Home/>
        },
        {
          path:'*',
          element:<NotFound/>
        }
    ]
  },
]);
export default router;