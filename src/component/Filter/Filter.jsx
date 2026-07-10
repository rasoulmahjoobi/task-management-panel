import { useState } from "react";
import "./Filter.css";
function FilterData(props) {
   

  return (
    <div className="filter-container">
      <div className="filter-head">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#6c16d4"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-funnel-icon lucide-funnel"
        >
          <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
        </svg>
        <span>فیلترها</span>
      </div>

      <div className="filter-btn-container">
        <button className="filter-btn all" onClick={()=>props.setFilter("all")}>همه</button>
        <button className="filter-btn done" onClick={()=>props.setFilter("done")}>تکمیل شده</button>
        <button className="filter-btn doing" onClick={()=>props.setFilter("doing")}>درحال انجام</button>
      </div>
    </div>
  );
}

export default FilterData;
