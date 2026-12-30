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

export async function createClient(client: Omit<Client, 'id'>): Promise<Client> {
    const response = await fetch(`${API_URL}/Clients`, {
        method: 'POST',
        headers: {
            'content-Type': 'application/json',
        },
        body: JSON.stringify(client),
    })
    if(!response.ok) {
        throw new Error('Não foi possível cadastrar o cliente.')
    }
    const createClient: Client = await response.json()

    return createClient    
}