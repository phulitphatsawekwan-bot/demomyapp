import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useThemeContext } from '../theme/ThemeContext';
import { useTheme } from "@mui/material/styles";
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import DashboardCustomizeOutlinedIcon from '@mui/icons-material/DashboardCustomizeOutlined';
import DynamicBreadcrumbs from './DynamicBreadcrumbs';

type MenuAppBarProps = {
  toggleSidebar: () => void;
};

export default function MenuAppBar({ toggleSidebar }: MenuAppBarProps) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const { toggleTheme, mode } = useThemeContext();
  const theme = useTheme()

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: theme.palette.background.default, boxShadow: 'none', m: 0, p: 0 }}>
        <Toolbar>
          <IconButton
            size="large"
            color="inherit"
            onClick={toggleSidebar}
            sx={{
              mr: 2,
              ml: '10px',
              backgroundColor: theme.palette.mode === 'dark'
                ? 'transparent'
                : theme.palette.background.default,
              border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
              borderRadius: '10px',
              padding: '7px',
              '&:hover': {
                backgroundColor: '#237bd42f',
                border: '1px solid #3bb1ffff'
              },
              '&:hover .menu-icon': {
                color: '#3bb1ff'
              },
              '&:hover .menu-text': {
                color: '#3bb1ff'
              },
            }}
          >
            <AppsRoundedIcon className="menu-icon" sx={{ color: theme.palette.text.primary }} />
            <Typography className="menu-text" sx={{ fontSize: '16px', ml: 1, color: theme.palette.text.primary }}>
              Menu
            </Typography>
          </IconButton>


          <DynamicBreadcrumbs />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          </Typography>



          {/*ปุ่ม Back Office*/}
          <IconButton
            size='large'
            sx={{
              color: theme.palette.text.primary,
              fontSize: '40px',
              border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
              borderRadius: '10px',
              padding: '7px',
              '&:hover': {
                backgroundColor: '#237bd42f',
                border: '1px solid #3bb1ffff',
                color: '#3bb1ff',
              },
            }}>
            <DashboardCustomizeOutlinedIcon className='account-icon' />
            <Typography sx={{ ml: 1 }}>Back Office</Typography>
          </IconButton>




          {/*ปุ่ม Download*/}
          <IconButton
            size='large'
            sx={{ '&:hover': { backgroundColor: 'transparent' } }}>
            <FileDownloadOutlinedIcon className='account-icon' sx={{
              color: theme.palette.text.primary,
              fontSize: '40px',
              border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
              borderRadius: '10px',
              padding: '7px',
              '&:hover': {
                backgroundColor: '#237bd42f',
                border: '1px solid #3bb1ffff',
                color: '#3bb1ff',
              },
            }} />
          </IconButton>



          {/*ปุ่ม Dark Mode แบบ toggle*/}
          <IconButton sx={{
            color: theme.palette.text.primary,
            fontSize: '40px',
            border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
            borderRadius: '10px',
            padding: '7px',
            '&:hover': {
              backgroundColor: '#237bd42f',
              border: '1px solid #3bb1ffff',
              color: '#3bb1ff',
            }
          }} onClick={toggleTheme} color="inherit">
            {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}

          </IconButton>




          {/* ปุ่ม Account จะโชว์เสมอ */}
          <div>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              sx={{ '&:hover': { backgroundColor: 'transparent' } }}
            >
              <AccountCircleOutlinedIcon className='account-icon' sx={{
                color: theme.palette.text.primary,
                fontSize: '40px',
                border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
                borderRadius: '10px',
                padding: '7px',
                '&:hover': {
                  backgroundColor: '#237bd42f',
                  border: '1px solid #3bb1ffff',
                  color: '#3bb1ff',
                },
              }} />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
