import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
} from '@mui/material'

import { NavLink } from 'react-router-dom'

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined'
const drawerWidth = 240

function Sidebar() {
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    borderRight: '1px solid',
                    borderColor: 'divider'
                },
            }}
        >
            <Toolbar />

            <List sx={{ px: 1.5, pt: 2 }}>
                <ListItemButton
                    component={NavLink}
                    to="/"
                    selected={false}
                    sx={{
                        '&.active': {
                            backgroundColor: 'action.selected',
                        },
                    }}
                >
                    <ListItemIcon>
                        <DashboardOutlinedIcon />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>

                <ListItemButton
                    component={NavLink}
                    to="/clients"
                    selected={false}
                    sx={{
                        '&.active': {
                            backgroundColor: 'action.selected',
                        },
                    }}
                >
                    <ListItemIcon>
                        <PeopleOutlinedIcon />
                    </ListItemIcon>
                    <ListItemText primary="Clientes" />
                </ListItemButton>
            </List>
        </Drawer>
    )
}

export default Sidebar