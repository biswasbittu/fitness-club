import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Mainlayouts from "../layouts/Mainlayouts";

const router = createBrowserRouter([
  {
    path: "/",
   element:<Mainlayouts/>,
    children:[
        {
            index:true,
            element:<Home/>
        }
    ]
  },
]);
export default router;