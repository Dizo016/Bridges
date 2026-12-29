import type { Client } from '../types/client'

const API_URL = 'https://localhost:7017'

export async function getClients(): Promise<Client[]> {
    const response = await fetch(`${API_URL}/Clients`)

    if (!response.ok) {
        throw new Error('Não foi possível carregar os clientes.')        
    }

    const clients: Client[] = await response.json()

    return clients
}