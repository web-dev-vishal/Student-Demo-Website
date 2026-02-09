import { useState, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  CircularProgress,
  Alert,
  Grid,
  Rating,
  Paper,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setError('');
    setLoading(true);
    const fetchCourse = async () => {
      try {
        const res = await apiClient.get(`/api/courses/${id}`);
        setCourse(res.data);
        setError('');
      } catch (err) {
        setError('Course not found');
        setCourse(null);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!user) return;
    setEnrolling(true);
    setError('');
    try {
      await apiClient.post(`/api/courses/${id}/enroll`);
      setCourse((prev) => ({
        ...prev,
        enrolledStudents: [...(prev?.enrolledStudents ?? []), user.id],
      }));
      alert('Successfully enrolled!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error && !course) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error" action={<Button component={Link} to="/courses" color="inherit">Back to courses</Button>}>
          {error}
        </Alert>
      </Container>
    );
  }

  const isEnrolled =
    user && course.enrolledStudents?.some((s) => (s._id || s).toString() === user.id?.toString());

  return (
    <Box sx={{ background: '#fafbfc', minHeight: '100%' }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
          color: 'white',
          py: 6,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                <Chip label={course.category} sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} size="small" />
                <Chip label={course.level} sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} size="small" />
              </Box>
              <Typography variant="h3" fontWeight={800} gutterBottom sx={{ letterSpacing: '-0.02em' }}>
                {course.title}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {course.instructor?.name || 'Unknown'} · {course.duration} hours · {course.lessons?.length || 0} lessons
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
              <Typography variant="h4" fontWeight={700}>
                {course.price > 0 ? `$${course.price}` : 'Free'}
              </Typography>
              {!isEnrolled ? (
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={handleEnroll}
                  disabled={enrolling || !user}
                  sx={{
                    mt: 2,
                    bgcolor: 'white',
                    color: 'primary.main',
                    '&:hover': { bgcolor: 'grey.100' },
                  }}
                >
                  {enrolling ? <CircularProgress size={26} color="inherit" /> : user ? 'Enroll now' : 'Login to enroll'}
                </Button>
              ) : (
                <Chip label="Enrolled" color="success" sx={{ mt: 2 }} />
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: 6 }}>
        {error && course && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            {course.thumbnail && (
              <CardMedia
                component="img"
                height="360"
                image={course.thumbnail}
                alt={course.title}
                sx={{ borderRadius: 2, mb: 3, objectFit: 'cover' }}
              />
            )}
            <Card elevation={0} sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  About this course
                </Typography>
                <Typography variant="body1" paragraph>
                  {course.description}
                </Typography>
                {course.lessons?.length > 0 && (
                  <>
                    <Typography variant="h6" fontWeight={600} gutterBottom sx={{ mt: 3 }}>
                      What you&apos;ll learn
                    </Typography>
                    <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                      {course.lessons.map((lesson, i) => (
                        <Typography component="li" key={i} variant="body2" sx={{ mb: 0.5 }}>
                          {lesson.title}
                        </Typography>
                      ))}
                    </Box>
                  </>
                )}
              </CardContent>
            </Card>

            {course.reviews?.length > 0 && (
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Reviews
                </Typography>
                {course.reviews.map((review, i) => (
                  <Paper key={i} variant="outlined" sx={{ p: 2, mb: 1.5, borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        {review.student?.name || 'Anonymous'}
                      </Typography>
                    </Box>
                    {review.comment && (
                      <Typography variant="body2">{review.comment}</Typography>
                    )}
                  </Paper>
                ))}
              </Box>
            )}
            {(!course.reviews || course.reviews.length === 0) && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
                No reviews yet. Be the first to review!
              </Typography>
            )}
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider', position: 'sticky', top: 100 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Course details
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Instructor: {course.instructor?.name || 'Unknown'}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                {course.enrolledStudents?.length || 0} students enrolled
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                {course.lessons?.length || 0} lessons
              </Typography>
              {course.rating > 0 && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Rating value={course.rating} readOnly precision={0.1} size="small" />
                  <Typography variant="body2">({course.reviews?.length || 0} reviews)</Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
