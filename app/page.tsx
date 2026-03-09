"use client";

import getTogetherResponse from "./api";
import { useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const send = async () => {
    setIsLoading(true);

    try {
      const response = await getTogetherResponse(prompt);
      setResponse(response);
      setIsError(false);
    } catch (e) {
      console.log(e);
      setIsError(true);
      setResponse("");
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col justify-center items-center m-10">
      <div className="py-5 px-10 rounded-xl flex flex-col gap-5">
        <h1 className="text-2xl font-bold">LLM API</h1>
        <div className="flex items-center gap-2">
          <label className="font-semibold">Prompt</label>
          <div>
            <input
              type="text"
              placeholder="Enter your prompt..."
              id="prompt"
              className="px-5 py-2 rounded-l-xl border border-neutral-300"
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              onClick={send}
              className="px-5 py-2 rounded-r-xl bg-blue-500 border border-blue-500 text-white font-semibold hover:bg-blue-400 active:bg-blue-700 cursor-pointer"
            >
              Send
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isLoading ? (
            <span className="block border-3 border-white border-t-green-500 border-r-green-500 size-5 rounded-full animate-spin ease-in-out"></span>
          ) : isError ? (
            <svg
              className="size-6"
              fill="#c51b1b"
              viewBox="0 0 32 32"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              stroke="#c51b1b"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <title>cancel</title>{" "}
                <path d="M10.771 8.518c-1.144 0.215-2.83 2.171-2.086 2.915l4.573 4.571-4.573 4.571c-0.915 0.915 1.829 3.656 2.744 2.742l4.573-4.571 4.573 4.571c0.915 0.915 3.658-1.829 2.744-2.742l-4.573-4.571 4.573-4.571c0.915-0.915-1.829-3.656-2.744-2.742l-4.573 4.571-4.573-4.571c-0.173-0.171-0.394-0.223-0.657-0.173v0zM16 1c-8.285 0-15 6.716-15 15s6.715 15 15 15 15-6.716 15-15-6.715-15-15-15zM16 4.75c6.213 0 11.25 5.037 11.25 11.25s-5.037 11.25-11.25 11.25-11.25-5.037-11.25-11.25c0.001-6.213 5.037-11.25 11.25-11.25z"></path>{" "}
              </g>
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="size-6"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="#00c950"
                  stroke-width="2.5"
                ></circle>{" "}
                <path
                  d="M8.5 12.5L10.5 14.5L15.5 9.5"
                  stroke="#00c950"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
              </g>
            </svg>
          )}

          {isLoading
            ? "Sending..."
            : isError
              ? "Something went wrong"
              : "Ready to send"}
        </div>
        {response ? (
          response
        ) : (
          <p className="text-neutral-500">Response will be here</p>
        )}
      </div>
    </div>
  );
}
