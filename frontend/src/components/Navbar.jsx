import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  useScrollTrigger,
  Slide,
} from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../context/AuthContext';

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    handleClose();
  };

  const navLinkSx = {
    fontWeight: 600,
    textDecoration: 'none',
    color: 'inherit',
    px: 1.5,
    py: 0.5,
    borderRadius: 2,
    '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' },
  };

  return (
    <HideOnScroll>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          color: 'text.primary',
        }}
      >
        <Toolbar sx={{ py: 0.5 }}>
          <Typography
            component={Link}
            to="/"
            variant="h6"
            sx={{
              flexGrow: 1,
              textDecoration: 'none',
              color: 'primary.main',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              '&:hover': { color: 'primary.dark' },
            }}
          >
            EduPlatform
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            <Button component={Link} to="/courses" sx={navLinkSx} color="inherit">
              Courses
            </Button>
            {user ? (
              <>
                <Button component={Link} to="/dashboard" sx={navLinkSx} color="inherit">
                  Dashboard
                </Button>
                <IconButton
                  size="large"
                  onClick={handleMenu}
                  sx={{ color: 'text.primary', ml: 0.5 }}
                  aria-label="account menu"
                >
                  <AccountCircle />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  PaperProps={{
                    sx: { mt: 1.5, borderRadius: 2, minWidth: 180, boxShadow: 2 },
                  }}
                >
                  <MenuItem disabled>
                    <Typography variant="body2" color="text.secondary">
                      {user?.name ?? 'User'}
                    </Typography>
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  sx={{ ...navLinkSx, color: 'text.secondary' }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  sx={{ ml: 0.5, borderRadius: 2 }}
                >
                  Get Started
                </Button>
              </>
            )}
          </Box>

          <IconButton
            sx={{ display: { md: 'none' }, color: 'text.primary' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>

        {mobileMenuOpen && (
          <Box
            sx={{
              display: { md: 'none' },
              py: 2,
              px: 2,
              borderTop: '1px solid rgba(0,0,0,0.06)',
              bgcolor: 'background.paper',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Button component={Link} to="/courses" fullWidth sx={{ justifyContent: 'flex-start' }} onClick={() => setMobileMenuOpen(false)}>
                Courses
              </Button>
              {user ? (
                <>
                  <Button component={Link} to="/dashboard" fullWidth sx={{ justifyContent: 'flex-start' }} onClick={() => setMobileMenuOpen(false)}>
                    Dashboard
                  </Button>
                  <Button fullWidth sx={{ justifyContent: 'flex-start' }} onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button component={Link} to="/login" fullWidth sx={{ justifyContent: 'flex-start' }} onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </Button>
                  <Button component={Link} to="/register" variant="contained" fullWidth onClick={() => setMobileMenuOpen(false)}>
                    Get Started
                  </Button>
                </>
              )}
            </Box>
          </Box>
        )}
      </AppBar>
    </HideOnScroll>
  );
}
