import {Routes,Route} from 'react-router-dom'
import Products from './Products.jsx'
import Success from './success.jsx'
import Cancel from './Cancel.jsx'

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/products" element={<Products/>} />
        <Route path='/success' element={<Success/>}/>       
         <Route path="cancel" element={<Cancel/>}/>
      </Routes>
    </>
  )
}

export default App
