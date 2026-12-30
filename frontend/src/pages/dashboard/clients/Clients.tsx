import { useEffect, useState } from 'react'
import { Box, Typography } from '@mui/material'

import ClientTable from '../../../components/clients/ClientTable'
import { getClients } from '../../../services/clientService'
import type { Client } from '../../../types/client'

function Clients() {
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
                Clientes
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Gerencie os clientes cadastrados na aplicação.
            </Typography>

            {loading ? (
                <Typography>Carregando clientes...</Typography>
            ) : error ? (
                <Typography color="error">
                    Não foi possível carregar os clientes.
                </Typography>
            ) : (
                <ClientTable clients={clients} />
            )}
        </Box>
    )
}

export default Clients