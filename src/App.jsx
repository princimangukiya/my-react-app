import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { router } from "./routes";
import { RouterProvider } from "react-router-dom";

function App() {
  return (
    <>
      <div>
        <RouterProvider router={router} />
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </>
  );
}

export default App;
