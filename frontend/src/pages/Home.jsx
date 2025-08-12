import React, { useEffect, useRef, useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useUser();
  const [listening, setListening] = useState(false)
  const isSpeakingRef = useRef(false)
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });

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
  };
  const startRecognition=()=>{
    try {
      recognitionRef.current?.start();
      setListening(true);
    } catch (error) {
      if(!error.message.includes("start")){
        console.error("Error starting speech recognition:", error);
      }
    }
  }
  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang='hi-IN';
    const voices = synth.getVoices();
    const hindiVoice = voices.find(v=>v.lang==='hi-IN');
    if(hindiVoice){
      utterance.voice=hindiVoice;
    }

    isSpeakingRef.current = true;
    utterance.onend = () => {
      isSpeakingRef.current = false;
      startRecognition();
    };
    synth.speak(utterance);
  };
  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    if (response) speak(response);
    

    if (type === "google_search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }
    if (type === "calculator_open") {
      window.open(`https://www.google.com/search?q=calculator`, "_blank");
    }
    if (type === "instagram_open") {
      window.open(`https://www.instagram.com/`, "_blank");
    }
    if (type === "facebook_open") {
      window.open(`https://www.facebook.com/`, "_blank");
    }
    if (type === "weather_show") {
      window.open(`https://www.google.com/search?q=weather`, "_blank");
    }
    if (type === "youtube_search" || type === "youtube_play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank"
      );
    }
  };
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    const isRecognizingRef = { current: false };

    const safeRecognition = ()=>{
      if(!isSpeakingRef.current && !isRecognizingRef.current){
        try {
          recognition.start();
        } catch (error) {
          console.error("Error starting speech recognition:", error);
        }
      }
    }
    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
    };
    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);

      if(!isSpeakingRef.current) {
        setTimeout(() => {
          safeRecognition();
        }, 1000);
      }
    };
    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);
      if(event.error!=="aborted" && !isSpeakingRef.current) {
        setTimeout(() => {
          safeRecognition();
        }, 1000);
      }
    };
    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      if (
        transcript
          .toLowerCase()
          .includes(userData?.user?.assistantName.toLowerCase())
      ) {
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);
        const data = await getGeminiResponse(transcript);
        handleCommand(data);
      }
    };
    const fallback=setInterval(()=>{
      if(!isRecognizingRef.current && !isSpeakingRef.current) {
        safeRecognition();
      }
    },10000);
    safeRecognition()
    return ()=>{
      recognition.stop();
      setListening(false);
      isRecognizingRef.current = false;
      clearInterval(fallback);
    }
  }, []);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col gap-[15px] relative">
      <button
        className="min-w-[150px] h-[60px] mt-[30px] bg-blue-500 absolute top-[20px] right-[20px] text-white rounded-full font-semibold text-[19px] cursor-pointer"
        onClick={handleLogout}
      >
        Logout
      </button>
      <button
        className="min-w-[150px] h-[60px] mt-[30px] bg-blue-500 absolute top-[100px] right-[20px] text-white rounded-full font-semibold text-[19px] px-[20px] py[10px] cursor-pointer"
        onClick={() => navigate("/customize")}
      >
        Customize Assistant
      </button>

      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img
          src={userData?.user?.assistantImage}
          alt="Profile"
          className=" h-full object-cover "
        />
      </div>
      <h1 className="text-white text-[18px] font-bold">
        I'm {userData?.user?.assistantName}
      </h1>
    </div>
  );
}

export default Home;
