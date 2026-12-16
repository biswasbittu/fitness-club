import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Mainlayouts from "../layouts/Mainlayouts";
import NotFound from "../pages/NotFound";
import Classes from "../pages/Classes";
import Trainers from "../pages/Trainers";
import BMI from "../pages/BMI";
import Contact from "../pages/Contact";
import TrainerDetails from "../pages/TrainerDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayouts />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "classes", // no leading "/" for child routes
        element: <Classes />,
      },
      { path: "trainers", element: <Trainers /> },
       { path: "trainers/:id", element: <TrainerDetails /> },
      { path: "bmi", element: <BMI /> },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
export default router;
