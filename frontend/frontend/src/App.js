import { useEffect, useRef, useState } from "react";

function App() {

  const [intruder, setIntruder] = useState(false);
  const [alarmEnabled, setAlarmEnabled] = useState(false);

  const audioRef = useRef(new Audio("/alarm.mp3"));

  const enableAlarm = () => {

    setAlarmEnabled(true);

    alert("Alarm Activated!");

    audioRef.current.play()
      .then(() => {

        audioRef.current.pause();
        audioRef.current.currentTime = 0;

      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {

    const checkStatus = async () => {

      try {

        const response = await fetch(
          "http://127.0.0.1:5000/status"
        );

        const data = await response.json();

        setIntruder(data.intruder);

        if (data.intruder && alarmEnabled) {

          audioRef.current.currentTime = 0;

          audioRef.current.play()
            .catch((err) => {
              console.log(err);
            });
        }

      } catch (error) {

        console.log(error);
      }
    };

    const interval = setInterval(checkStatus, 1000);

    return () => clearInterval(interval);

  }, [alarmEnabled]);

  return (

    <div style={{
      backgroundColor: "#0a0f1c",
      minHeight: "100vh",
      color: "white",
      padding: "20px",
      fontFamily: "Arial"
    }}>

      <h1 style={{ color: "#00ff88" }}>
        AI Border Security System
      </h1>

      <button
        onClick={enableAlarm}
        style={{
          padding: "12px 20px",
          background: "#00ff88",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          marginTop: "20px"
        }}
      >
        Activate Alarm
      </button>

      <div style={{
        marginTop: "30px",
        padding: "20px",
        background: intruder ? "red" : "#111827",
        borderRadius: "10px"
      }}>

        <h2>
          {intruder
            ? "⚠ INTRUDER DETECTED"
            : "AREA SECURE"}
        </h2>

      </div>

    </div>
  );
}

export default App;