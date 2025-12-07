import React, { useState } from "react";
import ToDoContainer from "../components/todocontainer";

function AboutPage() {
  const [showList, setShowList] = useState(true);

  return (
    <div className="about">
      <h2>Your To-Do List</h2>
      <button className="toggle-btn" onClick={() => setShowList(!showList)}>
        {showList ? "Hide List" : "Show List"}
      </button>
      {showList && <ToDoContainer />}
    </div>
  );
}

export default AboutPage;
