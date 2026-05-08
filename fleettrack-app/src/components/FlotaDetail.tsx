import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { Flota } from '../types/Flota'
import rawData from '../data.json'

const allFlotas = rawData as Flota[]

function FlotaDetail() {
  const { id } = useParams<{ id: string }>()
  const [flota, setFlota] = useState<Flota | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    setTimeout(() => {
      const found = allFlotas.find(f => f.id === Number(id))
      setFlota(found ?? null)
      setLoading(false)
    }, 800)
  }, [id])

  if (loading) {
    return (
      <div style={{ fontFamily: 'Georgia, serif', minHeight: '100vh', background: '#f0f4f8', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>Cargando detalle...</p>
      </div>
    )
  }

  if (!flota) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>Flota no encontrada.</p>
        <Link to="/">← Volver al listado</Link>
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

      <main style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          
          {/* Imagen grande arriba */}
          <img
            src={flota.imagen}
            alt={flota.nombre}
            style={{ width: '100%', height: '240px', objectFit: 'cover' }}
          />

          <div style={{ padding: '36px' }}>
            <Link to="/" style={{ color: '#888', fontSize: '0.85rem', textDecoration: 'none' }}>
              ← Volver al listado
            </Link>

            <h2 style={{ margin: '16px 0 4px', fontSize: '2rem', color: '#1a1a1a' }}>
              {flota.nombre}
            </h2>
            <p style={{ color: '#e94560', fontWeight: 600, margin: '0 0 28px' }}>
              {flota.ciudad}
            </p>

            <div style={{ display: 'flex', gap: '40px', marginBottom: '28px' }}>
              <div>
                <p style={{ margin: 0, fontSize: '0.7rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Total de buses
                </p>
                <p style={{ margin: '4px 0 0', fontSize: '1.4rem', fontWeight: 700 }}>
                  {flota.buses} unidades
                </p>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '0.7rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Estado actual
                </p>
                <p style={{ margin: '4px 0 0', fontSize: '1.4rem', fontWeight: 700 }}>
                  {flota.estado}
                </p>
              </div>
            </div>

            {/* Descripción */}
            <div style={{ marginBottom: '28px' }}>
              <p style={{ fontWeight: 700, marginBottom: '8px' }}>Descripción</p>
              <p style={{ color: '#555', lineHeight: '1.6', margin: 0 }}>
                {flota.descripcion}
              </p>
            </div>

            {/* Lista de servicios — esto es lo nuevo */}
            <div>
              <p style={{ fontWeight: 700, marginBottom: '12px' }}>Servicios disponibles</p>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {flota.servicios.map((servicio, index) => (
                  <li
                    key={index}
                    style={{
                      background: '#f0f4f8',
                      border: '1px solid #ddd',
                      borderRadius: '20px',
                      padding: '4px 14px',
                      fontSize: '0.85rem',
                      color: '#333'
                    }}
                  >
                    {servicio}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}

export default FlotaDetail