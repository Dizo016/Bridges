
import { useEffect, useState } from 'react'
import { Box, Typography, Button, Alert, Snackbar } from '@mui/material'

import ClientForm from '../../../components/clients/ClientForm'
import ClientTable from '../../../components/clients/ClientTable'
import { getClients } from '../../../services/clientService'
import type { Client } from '../../../types/client'

function Clients() {
    const [successOpen, setSuccessOpen] = useState(false)
    const [createdClientName, setCreatedClientName] = useState('')
    const [formOpen, setFormOpen] = useState(false)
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
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 3,
                }}
            >
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    Clientes
                </Typography>

                <Button
                    variant="contained"
                    onClick={() => setFormOpen(true)}
                >
                    Novo cliente
                </Button>
            </Box>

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

            <ClientForm
                open={formOpen}
                onClose={() => setFormOpen(false)}
                onCreated={(client) => {
                    setClients((currentClients) => [...currentClients, client])
                    setCreatedClientName(client.name)
                    setSuccessOpen(true)
                }}
            />
            <Snackbar
                open={successOpen}
                autoHideDuration={4000}
                onClose={() => setSuccessOpen(false)}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                <Alert
                    onClose={() => setSuccessOpen(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    Cliente {createdClientName} cadastrado com sucesso!
                </Alert>
            </Snackbar>
        </Box>
    )
}

export default Clients
