import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Home from "./routes/Home.jsx";
import CadastroPage from "./routes/CadastroPage.jsx";
import Clima from "./routes/Clima.jsx";
import Login from "./routes/Login.jsx";
import Mural from "./routes/Mural.jsx";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/cadastro",
        element: <CadastroPage />,
      },
      {
        path: "/clima",
        element: <Clima />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/mural",
        element: <Mural />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);