import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { Flota } from '../types/Flota'
import rawData from '../data.json'

const allFlotas = rawData as Flota[]

function Dashboard() {
  const [flotas, setFlotas] = useState<Flota[]>([])
  const [filter, setFilter] = useState<string>('Todos')
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    setTimeout(() => {
      setFlotas(allFlotas)
      setLoading(false)
    }, 1000)
  }, [])

  const filtered = filter === 'Todos'
    ? flotas
    : flotas.filter(f => f.estado === filter)

  const statusColor: Record<string, string> = {
    Activa: '#2d6a4f',
    Mantenimiento: '#b5451b',
    Suspendida: '#c0392b',
  }

  if (loading) {
    return (
      <div style={{ fontFamily: 'Georgia, serif', minHeight: '100vh', background: '#f0f4f8', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>Cargando flotas...</p>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'Georgia, serif', minHeight: '100vh', background: '#f0f4f8' }}>
      <header style={{
        background: '#1a1a2e',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h1 style={{ margin: 0, fontSize: '1.2rem', color: 'white' }}>
          <span style={{ color: '#e94560' }}>Movi</span> Colombia •
        </h1>
        <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Portal de Gestión de Flotas</span>
      </header>

      <main style={{ padding: '32px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0, fontSize: '1.6rem' }}>Flotas Registradas</h2>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '0.9rem' }}
          >
            <option value="Todos">Filtrar por estado</option>
            <option value="Activa">Activa</option>
            <option value="Mantenimiento">Mantenimiento</option>
            <option value="Suspendida">Suspendida</option>
          </select>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {filtered.map(flota => (
            <div key={flota.id} style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              {/* Imagen de la tarjeta */}
              <img
                src={flota.imagen}
                alt={flota.nombre}
                style={{ width: '100%', height: '160px', objectFit: 'cover' }}
              />

              <div style={{ padding: '16px' }}>
                <span style={{
                  background: statusColor[flota.estado],
                  color: 'white',
                  fontSize: '0.75rem',
                  padding: '3px 10px',
                  borderRadius: '20px',
                  fontWeight: 600,
                  display: 'inline-block',
                  marginBottom: '10px'
                }}>
                  {flota.estado}
                </span>

                <h3 style={{ margin: '0 0 4px', fontSize: '1rem', color: '#1a1a1a' }}>
                  {flota.nombre}
                </h3>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#555' }}>
                  {flota.ciudad}
                </p>
                <p style={{ margin: '0 0 14px', fontSize: '0.85rem', color: '#555' }}>
                  {flota.buses} buses
                </p>

                <Link
                  to={`/flota/${flota.id}`}
                  style={{ color: '#e94560', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}
                >
                  Ver detalle de la flota →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Dashboard