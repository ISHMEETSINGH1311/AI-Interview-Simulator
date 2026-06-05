import {

  useEffect,
  useRef,
  useState

} from "react";

import {

  useLocation,
  useNavigate

} from "react-router-dom";

import PageWrapper from "../components/PageWrapper";

import Sidebar from "../components/Sidebar";

function Interview() {

  const location = useLocation();

  const navigate = useNavigate();

  const company =
    location.state?.company || "Google";

  const videoRef = useRef(null);

  const recognitionRef = useRef(null);

  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [isRecording, setIsRecording] =
    useState(false);

  const [transcript, setTranscript] =
    useState("");

  const [timer, setTimer] =
    useState(0);

  const [confidence, setConfidence] =
    useState(92);

  const [emotion, setEmotion] =
    useState("Confident");

  const questions = [

    "Tell me about yourself.",

    "Explain your biggest project.",

    "What are your strengths?",

    "Why do you want to join this company?",

    "Explain a difficult technical challenge you solved."

  ];

  useEffect(() => {

    let interval;

    if (isRecording) {

      interval = setInterval(() => {

        setTimer((prev) => prev + 1);

      }, 1000);

    }

    return () =>
      clearInterval(interval);

  }, [isRecording]);

  useEffect(() => {

    async function startCamera() {

      try {

        const stream =
          await navigator.mediaDevices.getUserMedia({

            video: true,
            audio: true

          });

        if (videoRef.current) {

          videoRef.current.srcObject = stream;

        }

      } catch (error) {

        console.log(error);

      }

    }

    startCamera();

  }, []);

  useEffect(() => {

    const emotions = [

      "Confident",
      "Focused",
      "Professional",
      "Energetic",
      "Calm"

    ];

    const interval =
      setInterval(() => {

        setConfidence(
          Math.floor(
            80 + Math.random() * 20
          )
        );

        setEmotion(

          emotions[
            Math.floor(
              Math.random() *
              emotions.length
            )
          ]

        );

      }, 4000);

    return () =>
      clearInterval(interval);

  }, []);

  function startRecording() {

    const SpeechRecognition =

      window.SpeechRecognition ||

      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition not supported in this browser"
      );

      return;

    }

    const recognition =
      new SpeechRecognition();

    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.lang = "en-US";

    recognition.onresult = (event) => {

      let text = "";

      for (
        let i = 0;
        i < event.results.length;
        i++
      ) {

        text +=
          event.results[i][0]
            .transcript + " ";

      }

      setTranscript(text);

    };

    recognition.start();

    recognitionRef.current =
      recognition;

    setIsRecording(true);

  }

  function stopRecording() {

    recognitionRef.current?.stop();

    setIsRecording(false);

  }

  function nextQuestion() {

    if (
      questionIndex <
      questions.length - 1
    ) {

      setQuestionIndex(
        questionIndex + 1
      );

      setTranscript("");

    } else {

      navigate(

        "/results?score=88&technical=90&communication=85&confidence=92"

      );

    }

  }

  function formatTime(seconds) {

    const mins =
      Math.floor(seconds / 60);

    const secs =
      seconds % 60;

    return `${mins}:${secs
      .toString()
      .padStart(2, "0")}`;

  }

  return (

    <PageWrapper>

      <div className="min-h-screen bg-black text-white flex">

        <Sidebar />

        <div className="flex-1 p-6 md:p-10 overflow-hidden">

          <div className="max-w-[1600px] mx-auto">

            {/* HEADER */}

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">

              <div>

                <p className="text-cyan-400 font-bold mb-3">

                  LIVE AI INTERVIEW

                </p>

                <h1 className="text-5xl md:text-6xl font-black leading-tight">

                  {company}

                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                    AI Interview

                  </span>

                </h1>

              </div>

              <div className="flex flex-wrap gap-5">

                <div className="bg-zinc-900/60 border border-cyan-500/20 rounded-3xl px-6 py-5 backdrop-blur-2xl">

                  <p className="text-zinc-400 mb-2">

                    AI Status

                  </p>

                  <div className="flex items-center gap-3">

                    <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />

                    <h3 className="text-2xl font-black text-green-400">

                      ACTIVE

                    </h3>

                  </div>

                </div>

                <div className="bg-zinc-900/60 border border-orange-500/20 rounded-3xl px-6 py-5 backdrop-blur-2xl">

                  <p className="text-zinc-400 mb-2">

                    Interview Timer

                  </p>

                  <h3 className="text-3xl font-black text-orange-400">

                    {formatTime(timer)}

                  </h3>

                </div>

              </div>

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

              {/* LEFT */}

              <div className="xl:col-span-2 space-y-8">

                {/* QUESTION PANEL */}

                <div className="bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 border border-cyan-500/20 rounded-[40px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <div>

                      <p className="text-cyan-400 font-bold mb-2">

                        CURRENT QUESTION

                      </p>

                      <h2 className="text-4xl font-black">

                        AI Question #{questionIndex + 1}

                      </h2>

                    </div>

                    <div className="text-6xl">

                      🧠

                    </div>

                  </div>

                  <div className="bg-black/30 rounded-[30px] p-8 mb-8">

                    <p className="text-2xl md:text-3xl font-semibold leading-relaxed">

                      {questions[questionIndex]}

                    </p>

                  </div>

                  {/* BUTTONS */}

                  <div className="flex flex-wrap gap-5">

                    <button

                      onClick={startRecording}

                      className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"

                    >

                      Start Recording

                    </button>

                    <button

                      onClick={stopRecording}

                      className="bg-gradient-to-r from-red-500 to-pink-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"

                    >

                      Stop Recording

                    </button>

                    <button

                      onClick={nextQuestion}

                      className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"

                    >

                      Next Question

                    </button>

                  </div>

                </div>

                {/* TRANSCRIPT */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <div>

                      <p className="text-purple-400 font-bold mb-2">

                        LIVE TRANSCRIPT

                      </p>

                      <h2 className="text-4xl font-black">

                        Speech Recognition

                      </h2>

                    </div>

                    <div className="text-6xl">

                      🎤

                    </div>

                  </div>

                  <textarea

                    value={transcript}

                    onChange={(e) =>
                      setTranscript(
                        e.target.value
                      )
                    }

                    placeholder="Your answer transcript will appear here..."

                    className="w-full h-[250px] bg-black/30 border border-zinc-800 rounded-[30px] p-6 text-lg outline-none focus:border-cyan-500 resize-none"

                  />

                </div>

              </div>

              {/* RIGHT */}

              <div className="space-y-8">

                {/* CAMERA */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-6 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-6">

                    <h2 className="text-3xl font-black">

                      Live Camera

                    </h2>

                    <div className="text-5xl">

                      📹

                    </div>

                  </div>

                  <div className="rounded-[30px] overflow-hidden border border-zinc-800">

                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      className="w-full h-[350px] object-cover bg-black"
                    />

                  </div>

                </div>

                {/* AI ANALYSIS */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      AI Analysis

                    </h2>

                    <div className="text-5xl">

                      ⚡

                    </div>

                  </div>

                  <div className="space-y-6">

                    <div className="bg-black/30 rounded-3xl p-6">

                      <div className="flex items-center justify-between mb-4">

                        <p className="text-zinc-400">

                          Confidence Score

                        </p>

                        <h3 className="text-2xl font-black text-cyan-400">

                          {confidence}%

                        </h3>

                      </div>

                      <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                        <div
                          style={{
                            width: `${confidence}%`
                          }}
                          className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                        />

                      </div>

                    </div>

                    <div className="bg-black/30 rounded-3xl p-6">

                      <p className="text-zinc-400 mb-3">

                        Current Emotion

                      </p>

                      <h3 className="text-4xl font-black text-green-400">

                        {emotion}

                      </h3>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </PageWrapper>

  );

}

export default Interview;