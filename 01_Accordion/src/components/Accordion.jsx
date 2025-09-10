import React, { useState } from "react";
import data from "../assets/data.js";
import "./accordion.css";
const Accordion = () => {
  const [selected, setSelected] = useState(null);
  function handleCLick(getCurrentID) {
    setSelected(getCurrentID === selected ? null : getCurrentID);
  }

  return (
    <div className="container">
      {/* <div className="accordion"> */}
      {data && data.length === 0 ? (
        "Data not present"
      ) : (
        <>
          {data.map((item, i) => {
            return (
              <div className="accordion">
                <div key={i}>
                  <h3 onClick={() => handleCLick(item.id)}>{item.title}</h3>
                </div>

                {selected === item.id ? (
                  <>
                    <p>{item.content}</p>
                  </>
                ) : null}
              </div>
            );
          })}
        </>
      )}
      {/* </div> */}
    </div>
  );
};

export default Accordion;
