// make a list of the courses I will be taking, the ones I want to take, and the ones I have taken and are currently taking
import { useEffect, useState } from 'react'
import axios from 'axios' 
import './App.css'

function DataDraw() {
  const [text, setText] = useState('');
  const [backendresponseMsg, setbackendResponseMsg] = useState('');
  const handleSubmit = () => {
    axios.post('http://localhost:5000/api/newUser', {name: text})
      .then(res => {
        setbackendResponseMsg(res.data.message);
      })
      .catch(err => console.error("Error:", err));
  };
  return (
    <>
      <div>
        <h1>List about my courses at school</h1>
        <h3> Enter you Name Please:</h3>
          <input type = "text" value = {text} onChange = {(formtext) => setText(formtext.target.value)}/>
          <button onClick={handleSubmit}>Enter</button>
      </div>
        <h2 >{backendresponseMsg}</h2>
      <div>
        <Greeting/>
        <Completed/>
        <Current/>
        <ToDo text={text} />
      </div>
    </>
  )
}

function Greeting() {
  const [greeting, setGreeting] = useState("Loading...")

  useEffect(() => {
    axios.get('http://localhost:5000/api/hello')
      .then(res => setGreeting(res.data.message))
      .catch(err => {
        console.error("Error fetching data:", err);
        setGreeting("Why no worky");
      })
  }, [])

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <p>Backend: <strong>{greeting}</strong></p>
    </div>
  )
}
// new function
function Completed() {
  return (
    <div id = "Complete">
      <h2>Completed Courses</h2>
      <p>Intro to Art</p>
      <p>Intro to computer Programming</p>
      <p>One semester of spanish</p>
    </div>
  )
}

function Current() {
  const [currentlist, showcurrentlist] = useState(false);
  
  return (
    <div id = "Current">
      <h2>Current Courses</h2>
      <p>Full Stack Web Development</p>
      <p>Math Booster</p>
      <p>Other other semester of spanish</p>
    </div>
  )
}

function ToDo({ text }) {
  const [futurelist, showfuturelist] = useState(false);

  return (
    <div id = "Future">
      <h2>ToDo</h2>
      {/* <button onClick = {() => showfuturelist(!futurelist)} id = "todo">
        {futurelist ? "Hide Course1s" : "Show Courses"}
      </button> */}

      <button onClick={() => {
        axios.post('http://localhost:5000/api/newUser', {
        name: text
        })
        .then(res => console.log(res.data))
        .catch(err => console.error(err));
        }}>
        Enter
      </button>

      {futurelist && (
        <>
          <p>Calculus</p>
          <p>Spanish 3</p>
          <p>Biology</p>
        </>
      )}
    </div>
  )
}


export default DataDraw
