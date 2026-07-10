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
  const [filter, setFilter] = useState("all");

  let filteredData;

  if (filter === "all") {
    filteredData = testData;
  } else if (filter === "done") {
    filteredData = testData.filter((item) => item.status === "done");
  } else {
    filteredData = testData.filter((item) => item.status === "doing");
  }
  console.log("Filter:", filter);
  console.log("Filtered Data:", filteredData);
  return (
    <div className="App">
      <FilterData filter={filter} setFilter={setFilter} />
    </div>
  );
}

export default App;
