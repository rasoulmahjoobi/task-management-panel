import { useState } from "react";
import "./App.css";
import FilterData from "./component/Filter/Filter";

function App() {
  const testData = [
    {
      id: "1",
      status: "done",
    },
    {
      id: "2",
      status: "doing",
    },
    {
      id: "3",
      status: "done",
    },
    {
      id: "4",
      status: "doing",
    },
    {
      id: "5",
      status: "done",
    },
    {
      id: "6",
      status: "doing",
    },
  ];

  return (
    <div className="App">
      <FilterData testData={testData} />
    </div>
  );
}

export default App;