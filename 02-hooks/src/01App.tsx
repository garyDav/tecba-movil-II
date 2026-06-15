// Codigo JS o TS

function App() {
  const persona = {
    carnet: '1098776',
    nombre: 'Juan',
    apellido: 'Perez',
    edad: 30,
    ciudad: 'Madrid',
    direccion: {
      calle: 'Calle Mayor',
      numero: 10,
    },
    pasatiempo: ['futbol', 'programacion', 'musica'],
  }
  //   const { apellido, nombre, direccion: { calle } } = persona
  const { apellido, nombre } = persona
  const { direccion: { calle: calleJuan } } = persona
  // Forma 1: Antigua
  const pasatiempoJuan = persona.pasatiempo[0]
  // Forma 2: Desestructuración
  const { pasatiempo: [, , pasatiempoPerez] } = persona

  return (
    <div>
      <h1>Hola Mundo!!</h1>
      <h2>Nombre Completo: {persona.apellido + ' ' + persona.nombre}</h2>
      <h3>Dirección: {persona.direccion.calle}</h3>
      <span>Pasatiempo Favorito: {pasatiempoJuan}</span>
      <hr />

      <h2>Desestructuración</h2>
      <h2>Nombre Completo: {`${apellido} ${nombre}`}</h2>
      <h3>Dirección: {calleJuan}</h3>
      <span>Pasatiempo Favorito: {pasatiempoPerez}</span>
    </div>
  )
}

export default App
