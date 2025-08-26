import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setInput } from "../redux/palindromeSlice";
// import "/src/styles/NameSender.css";

const StringSender = () => {
  const [inputText, setInputText] = useState("");
  const dispatch = useDispatch();
  const word = useSelector((state) => state.palindrome.input);

  const handleSend = () => {
    console.log("Input text: ", inputText);
    dispatch(setInput(inputText));
    setInputText("");
    console.log("Redux text: ", word);
  };

  return (
    <div className="card">
      <h2>Enter a Word</h2>
      <input
        type="text"
        value={inputText}
        className="border b-2 border-black rounded-lg m-2"
        onChange={(e) => setInputText(e.target.value)}
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
};

export default StringSender;
