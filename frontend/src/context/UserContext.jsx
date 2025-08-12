import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { createContext } from 'react'
import { useContext } from 'react'
import axios from 'axios'
export const UserDataContext = createContext()

function UserContext({ children }) {
  const serverUrl = import.meta.env.VITE_SERVER_URL
  const [userData, setUserData] = useState(null)
  const [frontendImage, setFrontendImage] = useState(null)
  const [backendImage, setBackendImage] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const handleCurrentUser = async ()=>{
    try {
      const result =await axios.get(`${serverUrl}/api/user/profile`, {
        withCredentials: true
      })
      setUserData(result.data)
      console.log(result.data)
    } catch (error) {
      console.error(error)
    }
  }
  const getGeminiResponse = async (command)=>{
    try {
      const response = await axios.post(`${serverUrl}/api/user/asktoassistant`, {
        command
      }, {
        withCredentials: true
      })
      return response.data
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    handleCurrentUser()
  }, [])
  const value = {
    serverUrl,
    userData,
    setUserData,
    handleCurrentUser,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
    getGeminiResponse
  }
  return (
    <div>
      <UserDataContext.Provider value={value}>
        {children}
      </UserDataContext.Provider>
    </div>
  )
}

export default UserContext
export const useUser = () => useContext(UserDataContext)
