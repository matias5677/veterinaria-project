import api from './api'
export const getTurnos = () => api.get('/turnos?_expand=paciente').then(r=>r.data)
export const getTurno = (id) => api.get(`/turnos/${id}`).then(r=>r.data)
export const createTurno = (payload) => api.post('/turnos', payload).then(r=>r.data)
export const updateTurno = (id, payload) => api.put(`/turnos/${id}`, payload).then(r=>r.data)
export const deleteTurno = (id) => api.delete(`/turnos/${id}`).then(r=>r.data)