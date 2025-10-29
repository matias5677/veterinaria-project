import api from './api'
export const getUsuarios = () => api.get('/usuarios').then(r=>r.data)
export const getUsuario = (id) => api.get(`/usuarios/${id}`).then(r=>r.data)
export const createUsuario = (payload) => api.post('/usuarios', payload).then(r=>r.data)
export const updateUsuario = (id, payload) => api.put(`/usuarios/${id}`, payload).then(r=>r.data)
export const deleteUsuario = (id) => api.delete(`/usuarios/${id}`).then(r=>r.data)