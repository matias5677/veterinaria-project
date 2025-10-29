import React, {useEffect, useState} from 'react'
import { getTurnos, createTurno, updateTurno, deleteTurno } from '../services/turnsService'
import { getPacientes } from '../services/patientsService'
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

function Form({onSave, initial, pacientes}){
  const [f, setF] = useState(initial || {pacienteId:'', fecha:'', hora:'', motivo:'', estado:'pendiente'})
  useEffect(()=>setF(initial || {pacienteId:'', fecha:'', hora:'', motivo:'', estado:'pendiente'}),[initial])
  return (
    <Box component="form" onSubmit={e=>{e.preventDefault(); onSave(f)}} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <FormControl fullWidth size="small">
        <InputLabel>Paciente</InputLabel>
        <Select
          required
          value={f.pacienteId}
          onChange={e=>setF({...f,pacienteId:Number(e.target.value)})}
          label="Paciente"
        >
          <MenuItem value="">--Seleccione--</MenuItem>
          {pacientes.map(p => (
            <MenuItem key={p.id} value={p.id}>{p.nombre}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        label="Fecha"
        type="date"
        value={f.fecha}
        onChange={e=>setF({...f,fecha:e.target.value})}
        required
        fullWidth
        size="small"
        InputLabelProps={{ shrink: true }}
      />
      <TextField
        label="Hora"
        type="time"
        value={f.hora}
        onChange={e=>setF({...f,hora:e.target.value})}
        required
        fullWidth
        size="small"
        InputLabelProps={{ shrink: true }}
      />
      <TextField
        label="Motivo"
        value={f.motivo}
        onChange={e=>setF({...f,motivo:e.target.value})}
        fullWidth
        size="small"
      />
      <FormControl fullWidth size="small">
        <InputLabel>Estado</InputLabel>
        <Select
          value={f.estado}
          onChange={e=>setF({...f,estado:e.target.value})}
          label="Estado"
        >
          <MenuItem value="pendiente">Pendiente</MenuItem>
          <MenuItem value="confirmado">Confirmado</MenuItem>
          <MenuItem value="cancelado">Cancelado</MenuItem>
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

export default function Turns(){
  const [turnos, setTurnos] = useState([])
  const [pacientes, setPacientes] = useState([])
  const [editing, setEditing] = useState(null)
  useEffect(()=>{ refresh() ; getPacientes().then(setPacientes) },[])

  function refresh(){ getTurnos().then(setTurnos).catch(()=>{}) }

  async function onSave(data){
    try{
      if(editing) await updateTurno(editing.id, data)
      else await createTurno(data)
      setEditing(null)
      refresh()
    }catch(err){ console.error(err) }
  }

  async function onDelete(id){
    if(!confirm('Eliminar turno?')) return
    await deleteTurno(id)
    refresh()
  }

  return (
    <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Turnos
      </Typography>
      <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {editing ? 'Editar turno' : 'Nuevo turno'}
            </Typography>
            <Form onSave={onSave} initial={editing} pacientes={pacientes} />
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
                      <TableCell>Paciente</TableCell>
                      <TableCell>Fecha</TableCell>
                      <TableCell>Hora</TableCell>
                      <TableCell>Estado</TableCell>
                      <TableCell align="right">Acciones</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {turnos.map(t => (
                      <TableRow key={t.id} hover>
                        <TableCell>{t.paciente?.nombre || t.pacienteId}</TableCell>
                        <TableCell>{t.fecha}</TableCell>
                        <TableCell>{t.hora}</TableCell>
                        <TableCell>
                          <Chip
                            label={t.estado}
                            color={
                              t.estado === 'confirmado' ? 'success' :
                              t.estado === 'pendiente' ? 'warning' : 'error'
                            }
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            size="small"
                            onClick={() => setEditing(t)}
                            color="primary"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => onDelete(t.id)}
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
