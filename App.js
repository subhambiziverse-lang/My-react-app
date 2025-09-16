import React from "react";
import Card from "./components/costructor";
import data from "./data"

function App() {

  return (
    <div className="flex flex-col justify-center items-center">
      <div className="text-center p-16 bg-gray-400">
      <div>
        <h1 className="text-4xl">Top Personalities</h1>
      </div>
      <div></div>
      <Card Data={data}></Card>
      </div>
    </div>
  )
}

export default App;