import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { getUsuarios } from '../services/usersService'
import { TextField, Button, Container, Box, Typography, Alert, Paper } from '@mui/material'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const users = await getUsuarios()
      const u = users.find(x=> x.email === email && x.password === password)
      if(!u) {
        setError('Credenciales inválidas')
        return
      }
      const userToStore = { id: u.id, name: u.name, email: u.email, role: u.role }
      localStorage.setItem('user', JSON.stringify(userToStore))
      navigate('/')
    }catch(err){
      setError('Error al conectar con el servidor')
    }
  }

  return (
    <Container maxWidth="sm" sx={{ px: { xs: 2, sm: 3 } }}>
      <Box sx={{ mt: { xs: 4, sm: 8 }, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" component="h2" gutterBottom align="center">
            Login
          </Typography>
          <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              fullWidth
              variant="outlined"
            />
            <TextField
              label="Contraseña"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              fullWidth
              variant="outlined"
            />
            <Button 
              type="submit" 
              variant="contained" 
              color="primary" 
              fullWidth 
              size="large"
              sx={{ mt: 2 }}
            >
              Ingresar
            </Button>
            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          </Box>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 3 }}>
            Usuarios de prueba: admin@vet.com / admin123  -  vet1@vet.com / vet123
          </Typography>
        </Paper>
      </Box>
    </Container>
  )
}