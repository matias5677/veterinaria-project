import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Patients from './pages/Patients'
import Turns from './pages/Turns'
import Users from './pages/Users'
import ProtectedRoute from './components/ProtectedRoute'
import Nav from './components/Nav'

export default function App(){
  return (
    <div>
      <header>
        <div className='header-inner'>
          <div className='brand'>
            <div className='logo'>GV</div>
            <h1>Gestor Veterinaria</h1>
          </div>
          <Nav />
        </div>
      </header>
      <main>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/pacientes' element={<ProtectedRoute><Patients/></ProtectedRoute>} />
          <Route path='/turnos' element={<ProtectedRoute><Turns/></ProtectedRoute>} />
          <Route path='/usuarios' element={<ProtectedRoute adminOnly={true}><Users/></ProtectedRoute>} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </main>
    </div>
  )
}