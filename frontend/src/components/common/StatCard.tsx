import { Paper, Typography } from '@mui/material'

interface StatCardProps {
    title: string
    value: string | number
}

function StatCard({ title, value }: StatCardProps) {
    return (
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
                {title}
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 600, mt: 1 }}>
                {value}
            </Typography>
        </Paper>
    )
}

export default StatCard