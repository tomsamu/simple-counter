import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const reset = () => setCount(0);
  const increment = () => setCount(count + 1);
  const decrement = () => count > 0 && setCount(count - 1);

  return (
    <>
      <div className="wrapper flex flex-col mt-20 w-5/6 mx-auto shadow-lg rounded-xl overflow-hidden max-w-150">
        <header className="bg-blue-500 h-20 flex justify-between items-center px-4 text-white rounded-t-lg">
          <button className="cursor-pointer" aria-label="Reset" onClick={reset}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
          </button>
          <h1>Counter</h1>
          <button
            className="cursor-pointer"
            aria-label="Cog wheel. Currently no functionality."
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
          </button>
        </header>
        <main className="bg-white">
          <div
            id="top-count"
            className="flex bg-white py-12 flex-col items-center shadow-md rounded-b-lg mx-2"
          >
            <p className="uppercase text-slate-500">Count</p>
            <h2 className="text-8xl my-6 font-bold">{count}</h2>
            <p className="text-sm text-slate-500">Current count</p>
          </div>
          <div
            id="bottom-count"
            className="bg-white grid grid-cols-2 px-4 justify-items-center mx-2 my-10 shadow-md"
          >
            <button
              className={`text-5xl bg-red-100 p-4 border-2 border-slate-200 w-30 rounded-lg shadow-lg ${count === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
              onClick={decrement}
              aria-label="Decrement"
            >
              -
            </button>
            <button
              className="text-5xl text-green-500 bg-green-100 p-4 border-2 rounded-lg border-slate-200 w-30 shadow-lg cursor-pointer"
              onClick={increment}
              aria-label="Increment"
            >
              +
            </button>
            <button
              className={`col-span-2 text-xl font-bold text-blue-500 my-8 flex gap-2 justify-center ${count === 0 ? "text-gray-400 cursor-not-allowed" : "cursor-pointer"}`}
              onClick={reset}
              aria-label="Reset"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fillRule="evenodd"
                  d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z"
                  clipRule="evenodd"
                />
              </svg>
              Reset to 0
            </button>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
