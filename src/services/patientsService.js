import api from './api'
export const getPacientes = () => api.get('/pacientes').then(r=>r.data)
export const getPaciente = (id) => api.get(`/pacientes/${id}`).then(r=>r.data)
export const createPaciente = (payload) => api.post('/pacientes', payload).then(r=>r.data)
export const updatePaciente = (id, payload) => api.put(`/pacientes/${id}`, payload).then(r=>r.data)
export const deletePaciente = (id) => api.delete(`/pacientes/${id}`).then(r=>r.data)