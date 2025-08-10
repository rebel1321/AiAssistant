import { Navigate, Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Customize from "./pages/Customize";
import { useUser } from "./context/UserContext";
import Home from "./pages/Home";
import Customize2 from "./pages/Customize2";

function App() {
  const { userData,setUserData } = useUser();
  console.log(userData);
  return (
    <div>
      <ToastContainer />
    <Routes>
      <Route path="/" element={(userData?.user?.assistantImage && userData?.user?.assistantName)?<Home />:<Navigate to={"/customize"} />} />
      <Route path="/signup" element={!userData?<Signup />:<Navigate to={"/customize"} />} />
      <Route path="/signin" element={!userData?<Signin />:<Navigate to={"/customize"} />} />
      <Route path="/customize" element={userData?<Customize />:<Navigate to={"/signup"} />} />
      <Route path="/customize2" element={userData?<Customize2 />:<Navigate to={"/signup"} />} />
    </Routes>
    </div>
  )
}

export default App
