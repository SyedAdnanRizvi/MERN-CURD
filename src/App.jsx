import React , {useState} from 'react'
import {BrowserRouter ,Routes , Route} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Create from './components/Create'
import Update from './components/Update'
import User from './components/User'

const App = () => {

  return (
    <div>
       
      <BrowserRouter>
      <Routes>
        <Route path='/'  element={<User/>}></Route>
        <Route path='/create' element={<Create/>}></Route>
        <Route path='/update/:id' element={<Update/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
