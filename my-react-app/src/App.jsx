import { useState } from 'react'
import Sample from './pages/Sample'
import './App.css'
import Button from './pages/button'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>sreyas</h1>

      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Unde maiores quas accusamus facere, debitis sunt eligendi 
         veniam expedita minus laborum quam? Asperiores at nulla libero,
          vero cumque ullam eius praesentium.</p> */}
          <Sample/>

          {/* <Button /> */}
          
         
          
    </>
  )
}

export default App
