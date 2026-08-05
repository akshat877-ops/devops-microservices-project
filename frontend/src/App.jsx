import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api")    
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch(() =>
        setData({
          message: "Backend not reachable",
          version: "-"
        })
      );
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial"
      }}
    >
      <h1>DevOps Microservices Project</h1>

      <h2>
        {data
          ? data.message
          : "Loading..."}
      </h2>

      <h3>
        Version: {data ? data.version : "..."}
      </h3>
    </div>
  );
}

export default App;
