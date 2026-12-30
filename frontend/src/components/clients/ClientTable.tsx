import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'

import type { Client } from '../../types/client'

interface ClientTableProps {
    clients: Client[]
}

//cria a tabela contendo dados de cliente

function ClientTable({ clients }: ClientTableProps) {
    return (
        <TableContainer component={Paper} elevation={0}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Nome</TableCell>
                        <TableCell>E-mail</TableCell>
                        <TableCell>Telefone</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {clients.map((client) => (
                        <TableRow key={client.id}>
                            <TableCell>{client.name}</TableCell>
                            <TableCell>{client.email}</TableCell>
                            <TableCell>
                                {client.phone.replace(
                                    /^(\d{2})(\d{5})(\d{4})$/,
                                    '($1)$2-$3'
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default ClientTable