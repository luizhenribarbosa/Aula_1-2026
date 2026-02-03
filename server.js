import express from 'express'

const app = express()
const PORT = 3333

app.get('/', (request, response) => {
  response.json({ message: 'a IA aumentou o preço das memórias RAM`s' })
})

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})
