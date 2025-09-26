
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useLocation, Link as RouterLink } from 'react-router-dom';

export default function DynamicBreadcrumbs() {
  const location = useLocation();

  // แยก path เป็น array
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <Breadcrumbs separator=">" aria-label="breadcrumb">

      {pathnames.map((name, index) => {
        // สร้าง path ย้อนกลับ
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        // เปลี่ยนตัวอักษรจาก dash เป็น space และ capitalize
        const displayName = name
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        return isLast ? (
          <Typography key={routeTo} color="#35afe7ff">
            {displayName}
          </Typography>
        ) : (
          <Link key={routeTo} component={RouterLink} to={routeTo} underline="hover" color="inherit">
            {displayName}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}
