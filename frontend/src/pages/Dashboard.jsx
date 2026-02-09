import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Button,
  Paper,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/client';
import School from '@mui/icons-material/School';
import MenuBook from '@mui/icons-material/MenuBook';

export default function Dashboard() {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const fetch = async () => {
      try {
        const res = await apiClient.get('/api/courses');
        const userIdStr = user.id.toString();
        const enrolled = res.data.filter((course) =>
          course.enrolledStudents?.some((s) => (s._id || s).toString() === userIdStr)
        );
        setEnrolledCourses(enrolled);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [user]);

  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ py: { xs: 4, md: 6 }, background: '#fafbfc' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Welcome back, {user?.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Here&apos;s your learning overview
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'primary.main', color: 'white' }}>
                    <School />
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    Your profile
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Name:</strong> {user?.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Email:</strong> {user?.email}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Role:</strong> {user?.role}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Courses enrolled:</strong> {enrolledCourses.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'secondary.main', color: 'white' }}>
                    <MenuBook />
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    Learning progress
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" paragraph>
                  You&apos;re enrolled in {enrolledCourses.length} course{enrolledCourses.length !== 1 ? 's' : ''}.
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Keep learning to complete courses and earn certificates.
                </Typography>
                <Button variant="contained" component={Link} to="/courses" sx={{ mt: 1 }}>
                  Explore more courses
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Your enrolled courses
            </Typography>
            {enrolledCourses.length === 0 ? (
              <Paper variant="outlined" sx={{ p: 6, textAlign: 'center', borderRadius: 2 }}>
                <Typography color="text.secondary" paragraph>
                  You haven&apos;t enrolled in any courses yet.
                </Typography>
                <Button variant="contained" component={Link} to="/courses">
                  Browse courses
                </Button>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {enrolledCourses.map((course) => (
                  <Grid item key={course._id} xs={12} sm={6} md={4}>
                    <Card
                      component={Link}
                      to={`/course/${course._id}`}
                      sx={{
                        height: '100%',
                        textDecoration: 'none',
                        color: 'inherit',
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        '&:hover': { boxShadow: 2 },
                      }}
                    >
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                          {course.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" paragraph>
                          {course.description && course.description.length > 100
                            ? `${course.description.substring(0, 100)}...`
                            : (course.description || '')}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {course.instructor?.name || 'Unknown'} · {course.duration}h
                        </Typography>
                      </CardContent>
                      <Box sx={{ px: 2, pb: 2 }}>
                        <Button size="small" variant="contained" component="span">
                          Continue learning
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
