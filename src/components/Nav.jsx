import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Nav(){
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  function logout(){
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className='header-inner'>
    <nav className='controls'>
      <Link to='/'>Inicio</Link>
      {user ? (
        <>
          <Link to='/turnos'>Turnos</Link>
          <Link to='/pacientes'>Pacientes</Link>
          {user.role==='admin' && <Link to='/usuarios'>Usuarios</Link>}
          <span style={{marginLeft:8}}>Hola, {user.name}</span>
          <button onClick={logout} style={{marginLeft:8}}>Salir</button>
        </>
      ) : (
        <Link to='/login'>Login</Link>
      )}
    </nav>
    </div>
  )
}