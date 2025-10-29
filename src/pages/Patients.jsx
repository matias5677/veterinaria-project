import React, {useEffect, useState} from 'react'
import { getPacientes, createPaciente, updatePaciente, deletePaciente } from '../services/patientsService'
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
  IconButton
} from '@mui/material'
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material'

function Form({onSave, initial}){
  const [form, setForm] = useState(initial || {nombre:'', especie:'', raza:'', edad:'', duenio:'', historial:''})
  useEffect(()=>setForm(initial || {nombre:'', especie:'', raza:'', edad:'', duenio:'', historial:''}),[initial])
  return (
    <Box component="form" onSubmit={e=>{e.preventDefault(); onSave(form)}} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="Nombre"
        required
        value={form.nombre}
        onChange={e=>setForm({...form,nombre:e.target.value})}
        fullWidth
        size="small"
      />
      <TextField
        label="Especie"
        value={form.especie}
        onChange={e=>setForm({...form,especie:e.target.value})}
        fullWidth
        size="small"
      />
      <TextField
        label="Raza"
        value={form.raza}
        onChange={e=>setForm({...form,raza:e.target.value})}
        fullWidth
        size="small"
      />
      <TextField
        label="Edad"
        value={form.edad}
        onChange={e=>setForm({...form,edad:e.target.value})}
        fullWidth
        size="small"
      />
      <TextField
        label="Dueño"
        value={form.duenio}
        onChange={e=>setForm({...form,duenio:e.target.value})}
        fullWidth
        size="small"
      />
      <TextField
        label="Historial"
        value={form.historial}
        onChange={e=>setForm({...form,historial:e.target.value})}
        fullWidth
        multiline
        rows={4}
        size="small"
      />
      <Button type="submit" variant="contained" color="primary">
        Guardar
      </Button>
    </Box>
  )
}

export default function Patients(){
  const [pacientes, setPacientes] = useState([])
  const [editing, setEditing] = useState(null)
  useEffect(()=>{ refresh() },[])

  function refresh(){ getPacientes().then(setPacientes).catch(()=>{}) }

  async function onSave(data){
    try{
      if(editing){
        await updatePaciente(editing.id, data)
      }else{
        await createPaciente(data)
      }
      setEditing(null)
      refresh()
    }catch(err){ console.error(err) }
  }

  async function onDelete(id){
    if(!confirm('Eliminar paciente?')) return
    await deletePaciente(id)
    refresh()
  }

  return (
    <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Pacientes
      </Typography>
      <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {editing ? 'Editar paciente' : 'Nuevo paciente'}
            </Typography>
            <Form onSave={onSave} initial={editing} />
          </Paper>
        </Grid>
        <Grid item xs={12} lg={8}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Lista
            </Typography>

            {/* WRAPPER PARA SCROLL HORIZONTAL EN MÓVIL */}
            <div className="table-wrap">
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Nombre</TableCell>
                      <TableCell>Especie</TableCell>
                      <TableCell>Dueño</TableCell>
                      <TableCell align="right">Acciones</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pacientes.map(p=>(
                      <TableRow key={p.id} hover>
                        <TableCell>{p.nombre}</TableCell>
                        <TableCell>{p.especie}</TableCell>
                        <TableCell>{p.duenio}</TableCell>
                        <TableCell align="right">
                          <IconButton 
                            size="small" 
                            onClick={()=>setEditing(p)}
                            color="primary"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton 
                            size="small" 
                            onClick={()=>onDelete(p.id)}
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
