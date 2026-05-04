// make a list of the courses I will be taking, the ones I want to take, and the ones I have taken and are currently taking
import { useEffect, useState } from 'react'
import axios from 'axios' 
import './App.css'


function DataDraw() {
  const [text, setText] = useState('');
  return (
    <>
      <div>
        <h1>List about my courses at school</h1>
        <h3> Enter you Name Please:</h3>
          <input type = "text" value = {text} onChange = {(formtext) => setText(formtext.target.value)}/>
        <button onClick = {() => console.log('You entered in', text)}> Enter</button>
      </div>

      <div>
        <Completed/>
        <Current/>
        <ToDo/>
      </div>
    </>
  )
}

function Completed() {
  return (
    <div id = "Complete">
      <h2>Complted Courses</h2>
      <p>Intro to Art</p>
      <p>Intro to computer Programming</p>
      <p>One semester of spanish</p>
    </div>
  )
}

function Current() {
  return (
    <div id = "Current">
      <h2>Current Courses</h2>
      <p>Full Stack Web Development</p>
      <p>Math Booster</p>
      <p>Other other semester of spanish</p>
    </div>
  )
}

function ToDo() {
  const [futurelist, showfuturelist] = useState(false);

  return (
    <div id = "Future">

      <button onClick = {() => showfuturelist(!futurelist)} id = "todo">
        {futurelist ? "Hide ToDo" : "Show ToDo"}
      </button>
      <>
        <p>Calculus</p>
        <p>Spanish 3</p>
        <p>Biology</p>
      </>
    </div>
  )
}

export default DataDraw

// function Box() {
//   const [text, setText] = useState('');

//   return (
//     <div>
      
//       <input type = "text" value = {text} onChange = {(formtext) => setText(formtext.target.value)}/>
//       <button onClick = {() => console.log('You typed', text)}> Submit</button>
//     </div>
//   );
// }


// function App() {
//   const [greeting, setGreeting] = useState("Loading...")

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/hello')
//       .then(res => setGreeting(res.data.message))
//       .catch(err => {
//         console.error("Error fetching data:", err);
//         setGreeting("Server is not responding ");
//       })
//   }, [])

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px' }}>
//       <h1>MERN Stack Test</h1>
//       <p>Message from Backend: <strong>{greeting}</strong></p>
//       <Box />
//     </div>
//   )
// }

// export default App
