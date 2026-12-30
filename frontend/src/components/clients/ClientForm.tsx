
import { useState } from 'react'

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
} from '@mui/material'

import { createClient } from '../../services/clientService'
import type { Client } from '../../types/client'

interface ClientFormProps {
    open: boolean
    onClose: () => void
    onCreated: (client: Client) => void
}

function ClientForm({ open, onClose, onCreated }: ClientFormProps) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    const nameRegex = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^[1-9]\d(?:9\d{8}|\d{8})$/

    const validName =
        name.trim().length >= 2 &&
        name.trim().length <= 100 &&
        nameRegex.test(name.trim())

    const validEmail = emailRegex.test(email.trim())

    const phoneDigits = phone.replace(/\D/g, '')
    const normalizedPhone =
        phoneDigits.length > 11 && phoneDigits.startsWith('55')
            ? phoneDigits.slice(2)
            : phoneDigits

    const validPhone = phoneRegex.test(normalizedPhone)

    const handleSubmit = async () => {
        setSubmitted(true)
        setError('')

        if (!validName || !validEmail || !validPhone) {
            return
        }

        try {
            setSaving(true)

            const client = await createClient({
                name: name.trim(),
                email: email.trim(),
                phone: normalizedPhone,
            })

            onCreated(client)

            setName('')
            setEmail('')
            setPhone('')
            setSubmitted(false)

            onClose()
        } catch {
            setError('Não foi possível cadastrar o cliente.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
            <DialogTitle>Novo cliente</DialogTitle>

            <DialogContent>
                <TextField
                    label="Nome"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    fullWidth
                    margin="normal"
                    error={submitted && !validName}
                    helperText={
                        submitted && !validName
                            ? 'Informe um nome válido (2 a 100 caracteres).'
                            : ''
                    }
                />

                <TextField
                    label="E-mail"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    fullWidth
                    margin="normal"
                    error={submitted && !validEmail}
                    helperText={
                        submitted && !validEmail
                            ? 'Informe um endereço de e-mail válido.'
                            : ''
                    }
                />

                <TextField
                    label="Telefone"
                    value={phone}
                    onChange={(event) => {
                        const digits = event.target.value
                            .replace(/\D/g, '')
                            .slice(0, 11)

                        let formatted = digits

                        if (digits.length > 2) {
                            formatted = `(${digits.slice(0, 2)})${digits.slice(2)}`
                        }

                        if (digits.length > 7) {
                            formatted = `(${digits.slice(0, 2)})${digits.slice(2, 7)}-${digits.slice(7)}`
                        }

                        setPhone(formatted)
                    }}
                    fullWidth
                    margin="normal"
                    error={submitted && !validPhone}
                    helperText={
                        submitted && !validPhone
                            ? 'Informe um telefone brasileiro válido com DDD.'
                            : ''
                    }
                />

                {error && (
                    <TextField
                        value={error}
                        error
                        fullWidth
                        variant="standard"
                        slotProps={{ input: { readOnly: true } }}
                    />
                )}
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose} color="inherit" disabled={saving}>
                    Cancelar
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={saving}
                >
                    {saving ? 'Salvando...' : 'Salvar'}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ClientForm
