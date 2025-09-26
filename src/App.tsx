import { Box } from "@mui/material"
import { useTheme } from "@mui/material/styles"
import MenuAppBar from "./layout/MenuAppBar"
import SideBar from "./layout/SideBar"
import { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard"
import AccountandSecurity from "./pages/AccountandSecurity"
import Video from "./pages/Video"
import DeviceManagement from "./pages/DeviceManagement"
import Person from "./pages/Person"
import ParkingLots from "./pages/ParkingLots"
import AccessControl from "./pages/AccessControl"
import Visitor from "./pages/Visitor"
import Vehicle from "./pages/Vehicle"
import VisualMap from "./pages/VisualMap"
import IntelligentAnalysis from "./pages/IntelligentAnalysis"
import TemperatureScreening from "./pages/TemperatureScreening"
import AutomationRule from "./pages/AutomationRule"
import TrafficMonitor from "./pages/TrafficMonitor"
import AuditLog from "./pages/AuditLog"
import Maintenance from "./pages/Maintenance"
import Approval from "./pages/Approval"
import SystemSetting from "./pages/SystemSetting"
import ManageAccessLevels from "./subpages/accesslevel/ManageAccessLevels"


function App() {
  const theme = useTheme()

  // ✅ เพิ่ม state toggle sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev)
  }

  return (
    <Router>
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        Height: '100vh',
        backgroundColor: theme.palette.mode === 'dark'
          ? theme.palette.background.default
          : '#f0f0f0',
        color: theme.palette.text.primary,
      }}
    >
      <MenuAppBar toggleSidebar={toggleSidebar} />

      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        <SideBar isOpen={isSidebarOpen}
                 onClose={() => setIsSidebarOpen(false)} />
        <Box sx={{ position: 'absolute' , zIndex: 1 }}>
          <Routes>
            <Route path="/free-dashboard" element={<Dashboard />} />
            <Route path="/account-and-security" element={<AccountandSecurity />} />
            <Route path="/video" element={<Video />} />
            <Route path="/device-management" element={<DeviceManagement />} />
            <Route path="/person" element={<Person />} />
            <Route path="/parking-lots" element={<ParkingLots />} />
            <Route path="/access-control" element={<AccessControl />} />
            <Route path="/visitor" element={<Visitor />} />
            <Route path="/vehicle" element={<Vehicle />} />
            <Route path="/visual-map" element={<VisualMap />} />
            <Route path="/intelligent-analysis" element={<IntelligentAnalysis />} />
            <Route path="/temperature-screening" element={<TemperatureScreening />} />
            <Route path="/automation-rule" element={<AutomationRule />} />
            <Route path="/traffic-monitor" element={<TrafficMonitor />} />
            <Route path="/audit-log" element={<AuditLog />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/approval" element={<Approval />} />
            <Route path="/system-setting" element={<SystemSetting />} />


            {/* Access Control Sub Routes */}
            <Route path="/access-control/access-level/manage-access-level" element={<ManageAccessLevels />} />

          </Routes>
        </Box>
      </Box>
    </Box>
    </Router>
  )
}

export default App
