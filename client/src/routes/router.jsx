import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Mainlayouts from "../layouts/Mainlayouts";
import NotFound from "../pages/NotFound";
import Classes from "../pages/Classes";
import Trainers from "../pages/Trainers";
import BMI from "../pages/BMI";
import Contact from "../pages/Contact";
import TrainerDetails from "../pages/TrainerDetails";
import ClassDetails from "../components/PopularClasses/ClassDetails";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../pages/Register";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../pages/Dashboard";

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
      { path: "classes/:id", element: <ClassDetails /> },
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
  {
    element:<AuthLayout/>,
    children:[
      {
        path:"register",
        element:<Register/>
      },
      {
        path:"login",
        element:<Login/>
      }
    ]
  },
  {
    element: (
      <PrivateRoute>
        <Mainlayouts />
      </PrivateRoute>
    ),
    children: [
      { path: "dashboard", element: <Dashboard /> },
      // future private pages (booking, profile...) will be added here
    ],}
]);
export default router;
