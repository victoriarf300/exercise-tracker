import React, { useState } from "react";
import DurationExercise from "./components/DurationExercise/index.js";
import RepetitionExercise from "./components/RepetitionExercise/index.js";

function App() {
  return (
    <div>
      <h1>Exercise Tracker</h1>
      <DurationExercise />
      <RepetitionExercise />
    </div>
  );
}

export default App;
