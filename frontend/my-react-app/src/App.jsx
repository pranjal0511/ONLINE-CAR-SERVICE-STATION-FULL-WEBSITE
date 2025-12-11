import { useRoutes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  let routes = useRoutes([
    { path: "/", element: <Login /> },
    { path: "/register", element: <Register /> }
  ]);

  return routes;
}

export default App;
