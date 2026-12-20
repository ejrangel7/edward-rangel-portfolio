import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
    it('muestra el saludo', () => {
        render(<App />)
        expect(screen.getByRole('heading', { name: /hola edward/i })).toBeInTheDocument()
    })
})