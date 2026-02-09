import { Box, Container, Typography, Button, Grid, Card, CardContent, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import School from '@mui/icons-material/School';
import Schedule from '@mui/icons-material/Schedule';
import CardMembership from '@mui/icons-material/CardMembership';

const features = [
  {
    icon: <School sx={{ fontSize: 40 }} />,
    title: 'Expert Instructors',
    text: 'Learn from industry experts and educators passionate about teaching.',
  },
  {
    icon: <Schedule sx={{ fontSize: 40 }} />,
    title: 'Flexible Learning',
    text: 'Study at your own pace with lifetime access and progress tracking.',
  },
  {
    icon: <CardMembership sx={{ fontSize: 40 }} />,
    title: 'Certificates',
    text: 'Earn certificates upon completion to showcase your new skills.',
  },
];

const categories = ['Programming', 'Design', 'Business', 'Mathematics', 'Science', 'Language'];

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 50%, #0ea5e9 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            pointerEvents: 'none',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: 720,
              mx: 'auto',
            }}
            className="animate-fade-in-up"
          >
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.25rem', md: '3rem' },
                letterSpacing: '-0.03em',
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              Learn without limits
            </Typography>
            <Typography
              variant="h5"
              sx={{
                opacity: 0.95,
                fontWeight: 500,
                mb: 4,
                fontSize: { xs: '1.1rem', md: '1.35rem' },
              }}
            >
              Unlock your potential with expert-led courses and hands-on projects.
            </Typography>
            {user ? (
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/dashboard')}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 700,
                  '&:hover': { bgcolor: 'grey.100' },
                }}
              >
                Go to Dashboard
              </Button>
            ) : (
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/register')}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 700,
                    '&:hover': { bgcolor: 'grey.100' },
                  }}
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/courses')}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 4,
                    py: 1.5,
                    '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.12)' },
                  }}
                >
                  Browse Courses
                </Button>
              </Box>
            )}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography
          variant="h4"
          component="h2"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700, mb: 4 }}
        >
          Why EduPlatform?
        </Typography>
        <Grid container spacing={4}>
          {features.map((item, i) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
                className="animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>{item.icon}</Box>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.text}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 10 }}>
          <Typography variant="h5" component="h2" gutterBottom fontWeight={700}>
            Popular Categories
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1.5, mt: 2 }}>
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => navigate(`/courses?category=${cat.toLowerCase()}`)}
                sx={{
                  px: 2,
                  py: 1.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  '&:hover': { bgcolor: 'primary.light', color: 'white' },
                }}
                variant="outlined"
              />
            ))}
          </Box>
        </Box>
      </Container>
    </>
  );
}
