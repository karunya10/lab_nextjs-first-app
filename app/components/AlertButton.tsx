"use client";

import React from "react";

function AlertButton() {
  return (
    <button
      onClick={() => {
        alert("Hey!! You Clicked Me, Let's Talk!!");
      }}
      className="mt-8 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
    >
      {" "}
      Iam a button! Click me
    </button>
  );
}

export default AlertButton;
