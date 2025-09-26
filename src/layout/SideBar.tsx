import React, { useState, useEffect } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Collapse,
} from '@mui/material';
import { Link } from "react-router-dom";
import {
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined';
import GroupsIcon from '@mui/icons-material/Groups';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import TuneIcon from '@mui/icons-material/Tune';
import BadgeIcon from '@mui/icons-material/Badge';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import DeviceThermostatOutlinedIcon from '@mui/icons-material/DeviceThermostatOutlined';
import RuleOutlinedIcon from '@mui/icons-material/RuleOutlined';
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined';
import RestoreOutlinedIcon from '@mui/icons-material/RestoreOutlined';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeMenuItem, setActiveMenuItem] = useState<string | null>(null);
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setActiveMenu(null);
      setActiveMenuItem(null);
      setOpenSub(null);
    }
  }, [isOpen]);

  const menuItems = [
    { text: 'Free Dashboard', icon: <DashboardOutlinedIcon />, path: "/free-dashboard" },
    { text: 'Account and Security', icon: <SecurityOutlinedIcon />, path: "/account-and-security" },
    { text: 'Video', icon: <VideocamOutlinedIcon />, path: "/video" },
    { text: 'Device Management', icon: <DevicesOutlinedIcon />, path: "/device-management" },
    { text: 'Person', icon: <GroupsIcon />, path: "/person" },
    { text: 'Parking Lots', icon: <LocalParkingIcon />, path: "/parking-lots" },
    { text: 'Access Control', icon: <TuneIcon />, path: null },
    { text: 'Visitor', icon: <BadgeIcon />, path: "/visitor" },
    { text: 'Vehicle', icon: <DirectionsCarIcon />, path: "/vehicle" },
    { text: 'Visual Map', icon: <MapOutlinedIcon />, path: "/visual-map" },
    { text: 'Intelligent Analysis', icon: <AutoAwesomeOutlinedIcon />, path: "/intelligent-analysis" },
    { text: 'Temperature Screening', icon: <DeviceThermostatOutlinedIcon />, path: "/temperature-screening" },
    { text: 'Automation Rule', icon: <RuleOutlinedIcon />, path: "/automation-rule" },
    { text: 'Traffic Monitor', icon: <MonitorHeartOutlinedIcon />, path: "/traffic-monitor" },
    { text: 'Audit Log', icon: <RestoreOutlinedIcon />, path: "/audit-log" },
    { text: 'Maintenance', icon: <HandymanOutlinedIcon />, path: "/maintenance" },
    { text: 'Approval', icon: <FactCheckOutlinedIcon />, path: "/approval" },
    { text: 'System Setting', icon: <SettingsOutlinedIcon />, path: "/system-setting" },
  ];

  const handleMenuClick = (item: any, key: string) => {
    if (item.path) {
      setActiveMenu(null);
      setOpenSub(null);
      setActiveMenuItem(key);
      onClose();
    } else {
      setActiveMenu(prev => prev === item.text ? null : item.text);
      setActiveMenuItem(key);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'row' }}>
      {/* Sidebar หลัก */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 100,
          borderTopRightRadius: '10px',
          top: '2px',
          left: 0,
          width: isOpen ? 300 : 0,
          transition: 'width 0.2s',
          height: '885px',
          bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(41,41,41,0.7)' : 'rgba(255,255,255,0.7)',
          backdropFilter: 'blur(10px)',
          overflowY: 'hidden',
          overflowX: 'hidden',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        <Toolbar />
        <List sx={{ marginTop: -7 }}>
          {menuItems.map((item) => {
            const key = item.text === 'Access Control' ? 'access-control' : item.text;
            const isActive = activeMenuItem === key;
            return (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  sx={{
                    bgcolor: isActive ? '#237bd42f' : 'inherit',
                    border: isActive ? '1px solid #3bb1ffff' : 'none',
                    color: isActive ? '#3bb1ff' : 'inherit',
                    '&:hover': {
                      bgcolor: '#237bd42f',
                      border: '1px solid #3bb1ffff',
                      color: '#3bb1ff',
                    }
                  }}
                  component={item.path ? Link : "div"}
                  to={item.path || ""}
                  onClick={() => handleMenuClick(item, key)}
                >
                  <ListItemIcon sx={{ color: isActive ? '#3bb1ff' : 'inherit', minWidth: 35 }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <ListItemText
                      primary={<Typography sx={{ fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.text}</Typography>}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>
      </Box>

      {/* Sub Sidebar */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 100,
          borderRadius: '10px',
          top: '2px',
          left: '1px',
          width: activeMenu === 'Access Control' ? (isOpen ? 350 : 0) : 0,
          transition: 'width 0.3s ease',
          height: '885px',
          bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(41,41,41,0.7)' : 'rgba(255,255,255,0.7)',
          backdropFilter: 'blur(10px)',
          overflowY: 'hidden',
          overflowX: 'hidden',
        }}
      >
        <Toolbar sx={{ marginTop: -7 }} />
        <List sx={{gap: 1}}>
          {/* Submenu 1 */}
          <ListItemButton
            onClick={() => setOpenSub(prev => prev === 'sub1' ? null : 'sub1')}
            sx={{
              bgcolor: openSub === 'sub1' ? '#237bd42f' : 'inherit',
              border: openSub === 'sub1' ? '1px solid #3bb1ffff' : 'none',
              color: openSub === 'sub1' ? '#3bb1ff' : 'inherit',
              '&:hover': { bgcolor: '#237bd42f', border: '1px solid #3bb1ffff', color: '#3bb1ff' }
            }}
          >
            <ListItemText primary="Access Level" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
            {openSub === 'sub1' ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openSub === 'sub1'} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 4 }}>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/access-level/manage-access-level" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Manage Access Levels" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', }} />
              </ListItemButton>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/access-level/assign-by-access-level" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Assign by Access Level" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/access-level/assign-by-person" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Assign by Person" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/access-level/assign-by-department" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Assign by Department" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/access-level/assign-by-access-group" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Assign by Access Group" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Submenu 2 */}
          <ListItemButton
            onClick={() => setOpenSub(prev => prev === 'sub2' ? null : 'sub2')}
            sx={{
              bgcolor: openSub === 'sub2' ? '#237bd42f' : 'inherit',
              border: openSub === 'sub2' ? '1px solid #3bb1ffff' : 'none',
              color: openSub === 'sub2' ? '#3bb1ff' : 'inherit',
              '&:hover': { bgcolor: '#237bd42f', border: '1px solid #3bb1ffff', color: '#3bb1ff' }
            }}
          >
            <ListItemText primary="Search" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
            {openSub === 'sub2' ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openSub === 'sub2'} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: 4 }}>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/Search/identity-access-search" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Identity Access Search" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/Search/search-attendance-by-access-level" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Search Attendance by Access Level" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
              <ListItemButton sx={{'&:hover': { bgcolor: '#0080ffff', color: '#ffffffff' }}} component={Link} to="/access-control/Search/device-recorded-data-retrieval" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
                <ListItemText primary="Device recorded data retrieval" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Submenu 3 */}
          <ListItemButton sx={{'&:hover': { bgcolor: '#237bd42f', border: '1px solid #3bb1ffff', color: '#3bb1ff' }}} component={Link} to="/access-control/real-time-monitoring" onClick={() => { setOpenSub(null); setActiveMenu(null); setActiveMenuItem(null); onClose(); }}>
            <ListItemText primary="Real-Time Monitoring" sx={{ whiteSpace: 'nowrap', overflow: 'hidden' }} />
          </ListItemButton>
        </List>
      </Box>
    </Box>
  );
};

export default Sidebar;
