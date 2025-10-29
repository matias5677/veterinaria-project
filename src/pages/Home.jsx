import React, {useEffect, useState} from 'react'
import { getTurnos } from '../services/turnsService'
import { 
  Container, 
  Typography, 
  TextField, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Chip
} from '@mui/material'

export default function Home(){
  const [turnos, setTurnos] = useState([])
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')

  useEffect(()=>{
    getTurnos().then(setTurnos).catch(()=>{})
  },[])

  const filtered = turnos.filter(t=>{
    if(filter!=='all' && t.estado !== filter) return false
    if(q && !(t.paciente?.nombre||'').toLowerCase().includes(q.toLowerCase())) return false
    return true
  })

  return (
    <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Inicio / Turnos
      </Typography>
      <Typography variant="body1" paragraph>
        Bienvenido al sistema de gestión para la veterinaria.
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          label="Buscar paciente"
          variant="outlined"
          size="small"
          value={q}
          onChange={e => setQ(e.target.value)}
          sx={{ minWidth: 200 }}
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Estado</InputLabel>
          <Select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            label="Estado"
          >
            <MenuItem value="all">Todos</MenuItem>
            <MenuItem value="pendiente">Pendiente</MenuItem>
            <MenuItem value="confirmado">Confirmado</MenuItem>
            <MenuItem value="cancelado">Cancelado</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Paciente</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell>Hora</TableCell>
              <TableCell>Motivo</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map(t => (
              <TableRow key={t.id} hover>
                <TableCell>{t.paciente?.nombre || t.pacienteId}</TableCell>
                <TableCell>{t.fecha}</TableCell>
                <TableCell>{t.hora}</TableCell>
                <TableCell>{t.motivo}</TableCell>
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
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  )
}