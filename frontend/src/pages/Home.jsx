import React from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Home() {
  const {userData,serverUrl,setUserData} =useUser()
  const navigate = useNavigate();
  const handleLogout = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });

      if (result.status === 200) {
        toast.success("Logout successful");
        setUserData(null);
        navigate("/signin");
      }
    } catch (error) {
      toast.error("Logout failed");
      setUserData(null);
      console.error(error);
    }
  }
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col gap-[15px] relative">
        <button className='min-w-[150px] h-[60px] mt-[30px] bg-blue-500 absolute top-[20px] right-[20px] text-white rounded-full font-semibold text-[19px] cursor-pointer' onClick={handleLogout}>Logout</button>
        <button className='min-w-[150px] h-[60px] mt-[30px] bg-blue-500 absolute top-[100px] right-[20px] text-white rounded-full font-semibold text-[19px] px-[20px] py[10px] cursor-pointer' onClick={() => navigate("/customize")}>Customize Assistant</button>

      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img src={userData?.user?.assistantImage} alt="Profile" className=" h-full object-cover " />
      </div>
      <h1 className="text-white text-[18px] font-bold">I'm {userData?.user?.assistantName}</h1>
    </div>
  );
}

export default Home;
// 3:37
