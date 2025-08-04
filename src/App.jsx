import { useState, useEffect } from 'react';

import clickSound from './assets/zapsplat_household_switch_timer_portable_radiator_single_click_001_110092.mp3';
import setOSound from './assets/zapsplat_household_switch_timer_portable_radiator_simple_click_110091.mp3';
import rechedSound from './assets/zapsplat_multimedia_game_sound_twinkle_musical_soft_warm_simple_short_114238.mp3';
import lastsound from "./assets/zapsplat_multimedia_game_sound_mystery_musical_stab_mallets_warm_114232.mp3"

import './App.css';

const audio = new Audio(clickSound);
const audioO = new Audio(setOSound);
const rechedAudio = new Audio(rechedSound);
const lastAudio = new Audio(lastsound)

function App() {
  const [count, setCount] = useState(0);
  const [milestonesReached, setMilestonesReached] = useState(
    Array(10).fill(false)
  );

  // Load saved count from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("counter");
    if (saved !== null) {
      const num = Number(saved);
      setCount(num);

      // Restore milestones
      const restored = Array(10)
        .fill(false)
        .map((_, i) => num >= (i + 1) * 100);
      setMilestonesReached(restored);
    }
  }, []);

  // Handle count increment
  const func = () => {
    setCount((prev) => {
      const newCount = prev + 1;
      localStorage.setItem("counter", newCount);

      // If passed a new milestone
      const index = Math.floor(newCount / 100) - 1;
      if (index >= 0 && index < 10 && !milestonesReached[index]) {
        const updated = [...milestonesReached];
        updated[index] = true;
        rechedAudio.currentTime = 0;
        rechedAudio.play()
        setMilestonesReached(updated);
      }

      if (newCount === 1000) {
  lastAudio.currentTime = 0;
  lastAudio.play();

  setTimeout(() => {
    setCount(0);
    localStorage.setItem("counter", 0);
    setMilestonesReached(Array(10).fill(false));
  }, 1000);
}

      return newCount;
    });

    audio.currentTime = 0;
    audio.play();
  };

  // Handle reset
  const funcO = () => {
    setCount(0);
    localStorage.setItem("counter", 0);
    setMilestonesReached(Array(10).fill(false));
    audioO.currentTime = 0;
    audioO.play();
  };

  return (
    <>
      <div className="count_bar" style={{  display:" grid",alignItems:"center",position:"fixed",top:"10px",gridTemplateColumns: "repeat(5, 1fr)",justifyContent:"center", gap: "5px" }}>
        {milestonesReached.map((reached, i) => (
          <p
            key={i}
            style={{
              border:`solid 1px ${reached? "rgba(0, 255, 55, 1)": "rgba(255, 255, 255, 0.2)"}`,
              background: reached
                ? "rgba(0, 255, 21, 0.25)"
                : "rgba(255, 255, 255, 0.1)",
            }}
          >
            {(i + 1) * 100}
          </p>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >

            <button className="setO_counter" onClick={funcO}>
         RESET
        </button>

        <button className="primary_counter" onClick={func}>
          {count}
        </button>
       
  
      </div>
    <p
  onClick={() => {
    window.location.href = "https://www.linkedin.com/in/mopok-dh-75415a34a/";
  }}
  style={{
    position: "fixed",
    background: "rgba(255, 255, 255, 0.1)",
    fontSize: "18px",
    borderRadius: "26px",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    padding: "10px 15px",
    cursor: "pointer",
    bottom: "10px",
    left: "50%",
    transform: "translateX(-50%)"
  }}
>
  made by mopok
</p>

    </>
  );
}

export default App;
