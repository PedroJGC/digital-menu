import fastify from 'fastify'

const app = fastify()

app.get('', async () => {
  return { message: 'API do Digital Menu 🚀 com Postgres' }
})

app.listen({ port: 3333, host: '0.0.0.0' }).then(() => {
  console.log('🔥 Servidor rodando em http://localhost:3333')
})
