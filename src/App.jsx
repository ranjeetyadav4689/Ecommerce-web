import React from 'react'
import Navbar from './component/Navbar'
import Product from './component/Product'
import {Routes,Route} from 'react-router-dom'
import ProductDetails from './component/ProductDetails'
import Search from './component/Search'
function App() {
  return (
  <>
  <Navbar/>
 <Routes>
  <Route path='/' element={< Product/>}/>
  <Route path='/product/:id' element={<ProductDetails/>}/>
  <Route path='/search/:term' element={<Search/>}/>

 </Routes>
  </>

  )
}

export default App