import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ReactQueryProvider from "./providers/ReactQueryProvider";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <ReactQueryProvider>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      pauseOnHover
      draggable
    />
  </ReactQueryProvider>
);
