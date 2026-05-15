import { useState } from 'react'
import imageOne from './shopping.jpg'
import imageTwo from './man.jpg'
import './App.css'
import { GroceryList } from './GroceryList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
      <div className="container">
        <img src={imageOne} alt="grocery" width="200px"/>
      </div>
      <div className="container">
        <h1>Grocery List</h1>
      </div>
      
      <GroceryList />
      <div className="container">
        <img src={imageTwo} alt="delivery man" width="200px" />
      </div>
      
    </div>
  )
}

export default App
