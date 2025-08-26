import React, { useEffect, useState } from "react";
import axios from "axios";

const AxiosDemo = () => {
  //get method
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [response, setResponse] = useState({});
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  //post method
  const axiosPostMethodUsage = async () => {
    const res = await axios.post("https://jsonplaceholder.typicode.com/todos", {
      userId: 10,
      title: "Learning React",
      completed: false,
    });

    setResponse(res.data);
    console.log(res.data);
    alert("Successfully posted the data");
  };

  //put

  const axiosPutMethodUsage = async () => {
    const res = await axios.put(
      "https://jsonplaceholder.typicode.com/todos/2",
      {
        userId: 10,
        title: "Learning React",
        completed: false,
      }
    );

    setResponse(res.data);
    console.log(res.data);
    alert("Successfully updated");
  };

  //delete
  const axiosDeleteMethodUsage = () => {
    axios
      .delete("https://jsonplaceholder.typicode.com/todos/2")
      .then((res) => {
        console.log(res.data);
        alert(`Successfully deleted`);
      })
      .catch((err) => {
        console.log(err.nessage);
      });
  };

  return (
    <div>
      <h1>Axios Get Method Demo</h1>
      <h3>
        {error && <h5>Error occured :{error}</h5>}
        <ul>
          {data && data.map((value) => <li key={value.id}>{value.name}</li>)}
        </ul>
      </h3>

      <button onClick={axiosPostMethodUsage}>Click For Posting the data</button>
      <button onClick={axiosPutMethodUsage}>Click For Updating the data</button>
      <button onClick={axiosDeleteMethodUsage}>
        Click For Deleting the data
      </button>
    </div>
  );
};

export default AxiosDemo;
