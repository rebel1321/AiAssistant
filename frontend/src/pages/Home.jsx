import React, { useEffect, useRef, useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import aiImg from '../assets/ai.gif';
import userImg from '../assets/user.gif';
import { CgMenuRight } from 'react-icons/cg';
import { RxCross1 } from 'react-icons/rx';

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useUser();
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const [ham, setHam] = useState(false);

  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const isRecognizingRef = useRef(false);
  const intentionalStopRef = useRef(false);

  const synth = window.speechSynthesis;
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

  // Helper to start recognition safely
  const restartRecognition = () => {
    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognitionRef.current?.start();
        console.log("Recognition started");
      } catch (e) {
        if (e.name !== "InvalidStateError") {
          console.error("Error starting recognition:", e);
        }
      }
    }
  };

  const startRecognition = () => {
    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognitionRef.current?.start();
        console.log("Speech recognition started");
      } catch (error) {
        if (!error.message.includes("start")) {
          console.error("Error starting speech recognition:", error);
        }
      }
    }
  };

  const stopRecognition = () => {
    intentionalStopRef.current = true;
    recognitionRef.current?.stop();
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    const voices = synth.getVoices();
    const hindiVoice = voices.find(v => v.lang === 'hi-IN');
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }

    isSpeakingRef.current = true;
    utterance.onend = () => {
      setAiText("");
      isSpeakingRef.current = false;
      setTimeout(restartRecognition, 800); // restart after speaking
    };
    synth.cancel(); // Cancel any ongoing speech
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
    recognition.interimResults = false;
    recognitionRef.current = recognition;

    let isMounted = true;

    const startTimeout = setTimeout(() => {
      if (isMounted && !isSpeakingRef.current && !isRecognizingRef.current) {
        restartRecognition();
      }
    }, 1000);

    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);

      if (!intentionalStopRef.current && !isSpeakingRef.current && isMounted) {
        setTimeout(restartRecognition, 1000);
      }
      intentionalStopRef.current = false;
    };

    recognition.onerror = (event) => {
      console.warn("Speech recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);

      if (event.error !== "aborted" && !isSpeakingRef.current && isMounted) {
        setTimeout(restartRecognition, 1000);
      }
    };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      if (
        transcript
          .toLowerCase()
          .includes(userData?.user?.assistantName.toLowerCase())
      ) {
        setAiText("");
        setUserText(transcript);
        stopRecognition();
        const data = await getGeminiResponse(transcript);
        handleCommand(data);
        setAiText(data.response);
        setUserText("");
      }
    };

    // Greeting
    const greeting = new SpeechSynthesisUtterance(
      `Hello ${userData?.user?.name}, what can I help you with`
    );
    greeting.lang = 'hi-IN';
    synth.speak(greeting);

    return () => {
      isMounted = false;
      clearTimeout(startTimeout);
      recognition.stop();
      setListening(false);
      isRecognizingRef.current = false;
    };
  }, []);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col gap-[15px] relative overflow-hidden">
      <CgMenuRight className="lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]" onClick={() => setHam(true)} />
      <div className={`absolute lg:hidden top-0 w-full h-full bg-[#00000053] backdrop-blur-lg p-[20px] flex flex-col items-start gap-[20px] ${ham ? "translate-x-0" : "translate-x-full"} transition-transform`}>
        <RxCross1 className=" text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]" onClick={() => setHam(false)} />
        <button
          className="min-w-[150px] h-[60px] bg-blue-500 text-white rounded-full font-semibold text-[19px] cursor-pointer"
          onClick={handleLogout}
        >
          Logout
        </button>
        <button
          className="min-w-[150px] h-[60px] bg-blue-500 text-white rounded-full font-semibold text-[19px] px-[20px] py[10px] cursor-pointer"
          onClick={() => navigate("/customize")}
        >
          Customize Assistant
        </button>
        <div className="w-full h-[2px] bg-gray-400"></div>
        <h1 className="text-white font-semibold text-19px">History</h1>
        <div className="w-full h-[500px] gap-[20px] overflow-y-auto flex flex-col">
          {userData.user.history?.map((his, index) => (
            <span key={index} className="text-gray-300 text-[18px]">{his}</span>
          ))}
        </div>
      </div>

      <button
        className="min-w-[150px] h-[60px] mt-[30px] bg-blue-500 absolute top-[20px] right-[20px] text-white rounded-full font-semibold text-[19px] cursor-pointer hidden lg:block"
        onClick={handleLogout}
      >
        Logout
      </button>
      <button
        className="min-w-[150px] h-[60px] mt-[30px] bg-blue-500 absolute top-[100px] right-[20px] text-white rounded-full font-semibold text-[19px] px-[20px] py[10px] cursor-pointer hidden lg:block"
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
      {!aiText && <img src={userImg} alt="" className="w-[200px]" />}
      {aiText && <img src={aiImg} alt="" className="w-[200px]" />}
      <h1 className="text-white text-[18px] font-semibold text-wrap">
        {userText ? userText : aiText ? aiText : null}
      </h1>
    </div>
  );
}

export default Home;
