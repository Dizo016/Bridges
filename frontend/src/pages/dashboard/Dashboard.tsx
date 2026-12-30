import { useEffect, useState } from 'react'
import { Box, Grid, Typography } from '@mui/material'
import StatCard from '../../components/common/StatCard'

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

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6, md: 4}}>
                    <StatCard
                title="Clientes cadastrados"
                value={loading ? '...' : error ? 'Erro' : clients.length}
            />
                </Grid>
            </Grid>            
        </Box>
    )
}

export default Dashboard