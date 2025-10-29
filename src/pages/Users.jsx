import React, {useEffect, useState} from 'react'
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from '../services/usersService'
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip
} from '@mui/material'
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material'

function Form({onSave, initial}){
  const [f,setF] = useState(initial || {name:'', email:'', password:'', role:'veterinario'})
  useEffect(()=>setF(initial || {name:'', email:'', password:'', role:'veterinario'}),[initial])
  return (
    <Box component="form" onSubmit={e=>{e.preventDefault(); onSave(f)}} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="Nombre"
        value={f.name}
        onChange={e=>setF({...f,name:e.target.value})}
        required
        fullWidth
        size="small"
      />
      <TextField
        label="Email"
        type="email"
        value={f.email}
        onChange={e=>setF({...f,email:e.target.value})}
        required
        fullWidth
        size="small"
      />
      <TextField
        label="Contraseña"
        type="password"
        value={f.password}
        onChange={e=>setF({...f,password:e.target.value})}
        required
        fullWidth
        size="small"
      />
      <FormControl fullWidth size="small">
        <InputLabel>Rol</InputLabel>
        <Select
          value={f.role}
          onChange={e=>setF({...f,role:e.target.value})}
          label="Rol"
        >
          <MenuItem value="admin">Admin</MenuItem>
          <MenuItem value="veterinario">Veterinario</MenuItem>
        </Select>
      </FormControl>
      <Button 
        type="submit" 
        variant="contained" 
        color="primary"
        sx={{ mt: 1 }}
      >
        Guardar
      </Button>
    </Box>
  )
}

export default function Users(){
  const [users, setUsers] = useState([])
  const [editing, setEditing] = useState(null)
  useEffect(()=>refresh(),[])
  function refresh(){ getUsuarios().then(setUsers).catch(()=>{}) }

  async function onSave(data){
    try{
      if(editing) await updateUsuario(editing.id, data)
      else await createUsuario(data)
      setEditing(null); refresh()
    }catch(err){ console.error(err) }
  }

  async function onDelete(id){
    if(!confirm('Eliminar usuario?')) return
    await deleteUsuario(id); refresh()
  }

  return (
    <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Usuarios (solo admins)
      </Typography>
      <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {editing ? 'Editar usuario' : 'Nuevo usuario'}
            </Typography>
            <Form onSave={onSave} initial={editing} />
          </Paper>
        </Grid>
        <Grid item xs={12} lg={8}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Lista de usuarios
            </Typography>

            {/* WRAPPER PARA SCROLL HORIZONTAL EN MÓVIL */}
            <div className="table-wrap">
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Nombre</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Rol</TableCell>
                      <TableCell align="right">Acciones</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map(u => (
                      <TableRow key={u.id} hover>
                        <TableCell>{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          <Chip
                            label={u.role}
                            color={u.role === 'admin' ? 'secondary' : 'primary'}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            size="small"
                            onClick={() => setEditing(u)}
                            color="primary"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => onDelete(u.id)}
                            color="error"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>

          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
