// import React, { useState } from 'react'
// import './App.css'

// // const App = () => {
// //   const [count, setCount] = useState(0)

// //   return (
// //   <div className="container">
// //   <h1>Counter: {count}</h1>
// //   <div className="buttons">
// //     <button className="increment" onClick={() => setCount(count + 1)}>+</button>
// //     <button className="decrement" onClick={() => setCount(count - 1)}>-</button>
// //     <button className="reset" onClick={() => setCount(0)}>Reset</button>
// //     </div>
// //   </div>
// //   )
// // }

// const App=() => {
//   const[name,setName] = useState('')
//   const[age,setAge] = useState(0)
//   const[city,setCity] = useState('')
//   const[country,setCountry] = useState('')
//   return (
//     <div>
//       <h1>Personal Information</h1>
//       <input type="text" placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />
//       <input type="number" placeholder='Age' value={age} onChange={(e) => setAge(e.target.value)} />
//       <input type="text" placeholder='City' value={city} onChange={(e) => setCity(e.target.value)} />
//       <input type="text" placeholder='Country' value={country} onChange={(e) => setCountry(e.target.value)} />
//       <h2>Entered Information:</h2>
//       <p>Name: {name}</p>
//       <p>Age: {age}</p>
//       <p>City: {city}</p>
//       <p>Country: {country}</p>
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmi, setBmi] = useState(null)
  const [status, setStatus] = useState('')

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Enter both values")
      return
    }

    const h = height / 100 // cm → meters
    const result = (weight / (h * h)).toFixed(2)

    setBmi(result)

    if (result < 18.5) setStatus("Underweight")
    else if (result < 24.9) setStatus("Normal")
    else if (result < 29.9) setStatus("Overweight")
    else setStatus("Obese")
  }

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <div className="inputs">
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <button className="btn" onClick={calculateBMI}>
        Calculate
      </button>

      {bmi && (
        <div className="result">
          <h2>Your BMI: {bmi}</h2>
          <p>{status}</p>
        </div>
      )}
    </div>
  )
}

export default App