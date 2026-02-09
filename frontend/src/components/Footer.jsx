import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const footerLinks = [
  { label: 'Courses', to: '/courses' },
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 5,
        mt: 'auto',
        background: 'linear-gradient(180deg, #f1f5f9 0%, #e2e8f0 100%)',
        borderTop: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography
              component={RouterLink}
              to="/"
              variant="h6"
              sx={{
                fontWeight: 800,
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': { color: 'primary.dark' },
              }}
            >
              EduPlatform
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Learn without limits.
            </Typography>
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', gap: 3 }}>
              {footerLinks.map(({ label, to }) => (
                <Link
                  key={to}
                  component={RouterLink}
                  to={to}
                  underline="none"
                  color="text.secondary"
                  sx={{
                    fontWeight: 500,
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {label}
                </Link>
              ))}
            </Box>
          </Grid>
        </Grid>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
          © {new Date().getFullYear()} EduPlatform. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
