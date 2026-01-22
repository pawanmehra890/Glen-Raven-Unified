import { useState } from 'react'

// Testing shared package imports
import { APP_CONFIG, ROUTES } from '@glen-raven/shared/constants'
import { formatDate, formatCurrency } from '@glen-raven/shared/utils'
import { colors } from '@glen-raven/ui/themes'
import { HomeIcon } from '@glen-raven/ui/icons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'Inter, system-ui, sans-serif',
      backgroundColor: '#f9fafb',
      padding: '2rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <HomeIcon size={40} color={colors.tertiary.DEFAULT} />
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 'bold',
          color: colors.tertiary.DEFAULT,
          margin: 0
        }}>
          {APP_CONFIG.APP_NAME}
        </h1>
      </div>
      
      <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
        Monorepo Web App is running! 🎉
      </p>

      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        textAlign: 'center',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h2 style={{ marginBottom: '1rem', color: '#1f2937' }}>
          Shared Package Test
        </h2>
        
        <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>
          <strong>Date:</strong> {formatDate(new Date())}
        </p>
        
        <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>
          <strong>Currency:</strong> {formatCurrency(1234.56)}
        </p>
        
        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
          <strong>Login Route:</strong> {ROUTES.LOGIN}
        </p>

        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            backgroundColor: colors.tertiary.DEFAULT,
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Count: {count}
        </button>
      </div>

      <p style={{ 
        marginTop: '2rem', 
        color: '#9ca3af',
        fontSize: '0.875rem'
      }}>
        v{APP_CONFIG.VERSION}
      </p>
    </div>
  )
}

export default App
