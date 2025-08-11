import React, { use, useState } from 'react'
import { useUser } from '../context/UserContext';
import axios from 'axios';
import { toast } from "react-toastify";
import {MdKeyboardBackspace} from "react-icons/md"
import { useNavigate } from 'react-router-dom';

function Customize2() {
  const {userData,backendImage,selectedImage,serverUrl,setUserData} = useUser()
  const [assistantName, setAssistantName] = useState(userData?.user?.assistantName || ''  );
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleUpdateAssistant = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('assistantName', assistantName);
      if (backendImage) {
        formData.append('assistantImage', backendImage);
      } else {
        formData.append('imageUrl', selectedImage);
      }
      const result = await axios.post(`${serverUrl}/api/user/update`, formData, {
        withCredentials: true,
      });
      if (result.status === 200 && result.data) {
        setUserData(result.data);
        setLoading(false);
        toast.success('Assistant updated successfully');
        navigate('/');
      } else {
        toast.error('Unexpected response from server');
      }
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        toast.error(`Failed to update assistant: ${error.response.data.message}`);
      } else {
        toast.error('Failed to update assistant');
      }
      console.error(error);
    }
  }

  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] gap-[20px] relative '>
      <MdKeyboardBackspace className='absolute top-[30px] left-[30px] text-white cursor-pointer w-[25px] h-[25px]' onClick={() => navigate('/customize')} />
      <h1 className='text-white text-[30px] mb-[40px] text-center'>Enter your <span className='text-blue-200'>Assistant Name</span></h1>
      <input type="text" placeholder='Assistant Name' className='w-full max-w-[600px] h-[60px]  outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]' required value={assistantName} onChange={(e) => setAssistantName(e.target.value)} />
      {assistantName && <button className='min-w-[200px] h-[60px] mt-[30px] bg-blue-500 text-white rounded-full font-semibold text-[19px] cursor-pointer' disabled={loading} onClick={() => {
        handleUpdateAssistant()
        
      }}>{loading ? 'Creating Assistant...' : 'Create Assistant'}</button>
}
    </div>
  )
}

export default Customize2