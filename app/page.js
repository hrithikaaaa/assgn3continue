"use client";
import { useState, useEffect } from "react";

export default function Page() {
  const moods = ["😫", "😐", "🙂", "😊", "🔥"];

  const [timeLeft, setTimeLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);

  const [startMood, setStartMood] = useState(null);
  const [endMood, setEndMood] = useState(null);

  const [sessions, setSessions] = useState([]);

  /* ---------------- TIMER ---------------- */

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const formatTime = () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartStop = () => {
    if (!startMood) {
      alert("Select start mood first 🙂");
      return;
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(1500);
  };

  /* ---------------- LOCAL STORAGE ---------------- */

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("sessions")) || [];
    setSessions(stored);
  }, []);

  const saveSession = () => {
    if (!endMood) {
      alert("Select end mood 😊");
      return;
    }

    const newSession = {
      id: Date.now(),
      startMood,
      endMood,
      duration: 25,
      date: new Date().toLocaleDateString(),
    };

    const updated = [...sessions, newSession];

    localStorage.setItem("sessions", JSON.stringify(updated));
    setSessions(updated);

    setStartMood(null);
    setEndMood(null);
    resetTimer();
  };

  /* ---------------- SUMMARY ---------------- */

  const today = new Date().toLocaleDateString();

  const todaySessions = sessions.filter(s => s.date === today);

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

      <h1 className="text-3xl font-bold mb-6">
        Focus & Mood Companion
      </h1>

      {/* TIMER CARD */}
      <div className="bg-white rounded-xl shadow-md p-6 w-96 text-center mb-6">

        <h2 className="text-lg font-semibold mb-3">Start Mood</h2>

        <div className="flex justify-center gap-3 mb-4">
          {moods.map(mood => (
            <button
              key={mood}
              onClick={() => setStartMood(mood)}
              className={`text-2xl p-2 rounded-lg transition 
                ${startMood === mood ? "bg-blue-100 scale-110" : "hover:bg-gray-100"}`}
            >
              {mood}
            </button>
          ))}
        </div>

        <div className="text-5xl font-bold mb-4">
          {formatTime()}
        </div>

        <div className="flex justify-center gap-3 mb-4">
          <button
            onClick={handleStartStop}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            {isRunning ? "Stop" : "Start"}
          </button>

          <button
            onClick={resetTimer}
            className="bg-gray-400 text-white px-4 py-2 rounded-lg"
          >
            Reset
          </button>
        </div>

        <h2 className="text-lg font-semibold mb-3">End Mood</h2>

        <div className="flex justify-center gap-3 mb-4">
          {moods.map(mood => (
            <button
              key={mood}
              onClick={() => setEndMood(mood)}
              className={`text-2xl p-2 rounded-lg transition 
                ${endMood === mood ? "bg-green-100 scale-110" : "hover:bg-gray-100"}`}
            >
              {mood}
            </button>
          ))}
        </div>

        {timeLeft === 0 && (
          <button
            onClick={saveSession}
            className="bg-green-500 text-white px-4 py-2 rounded-lg"
          >
            Save Session ✅
          </button>
        )}
      </div>

      {/* SUMMARY CARD */}
      <div className="bg-white rounded-xl shadow-md p-6 w-96">

        <h2 className="text-xl font-semibold mb-3">
          Today’s Summary
        </h2>

        <p className="mb-2">
          Focus Sessions: <strong>{todaySessions.length}</strong>
        </p>

        <div>
          {todaySessions.map(session => (
            <div
              key={session.id}
              className="flex justify-between border-b py-2"
            >
              <span>
                {session.startMood} → {session.endMood}
              </span>
              <span>{session.duration} min</span>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}