import { useEffect, useState } from 'react'
import { Box, Paper, Typography } from '@mui/material'

import { getClients } from '../../services/clientService'
import type { Client } from '../../types/client'

function Dashboard() {
    const [clients, setClients] = useState<Client[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        async function loadClients() {
            try {
                const data = await getClients()
                setClients(data)
            } catch {
                setError(true)
            } finally {
                setLoading(false)
            }
        }

        loadClients()
    }, [])

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 600 }} gutterBottom>
                Dashboard
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Bem-vindo ao Bridges. Aqui você acompanha os principais dados da aplicação.
            </Typography>

            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                }}
            >
                <Typography variant="subtitle2" color="text.secondary">
                    Clientes cadastrados
                </Typography>

                <Typography variant="h4" sx={{ fontWeight: 600, mt: 1 }}>
                    {loading ? '...' : error ? 'Erro' : clients.length}
                </Typography>
            </Paper>
        </Box>
    )
}

export default Dashboard