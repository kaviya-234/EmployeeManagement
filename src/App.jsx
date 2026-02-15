import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListEmployeeComponent from './Component/ListEmployeeComponent'
import HeaderComponent from './Component/HeaderComponent'
import FooterComponent from './Component/FooterComponent'
import { BrowserRouter, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import EmployeeComponent from './Component/EmployeeComponent'


function App() {
 

  return (
    <BrowserRouter>
      <HeaderComponent />

      <Routes>
        {/* http://localhost:5000 */}
        <Route path='/' element={<ListEmployeeComponent />} />
        {/* //http://localhost:5000/employees */}
        <Route path='/employees' element={<ListEmployeeComponent />} />
        {/* //http://localhost:5000/add-employee */}
        <Route path='/add-employee' element={<EmployeeComponent/>} />
        {/* //http://localhost:5000/update-employee/:id */}
        <Route path='/update-employee/:id' element={<EmployeeComponent/>} />
      </Routes>
      <FooterComponent />

    </BrowserRouter>
  )
}

export default App
