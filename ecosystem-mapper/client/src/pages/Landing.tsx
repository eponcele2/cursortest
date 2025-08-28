import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Groups as GroupsIcon,
  Assessment as AssessmentIcon,
  Map as MapIcon,
  Timeline as TimelineIcon,
  Handshake as HandshakeIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

const features = [
  {
    icon: <GroupsIcon fontSize="large" />,
    title: 'Stakeholder Inventory',
    description: 'Track individuals, initiatives, and institutions making significant impact in your community.',
  },
  {
    icon: <AssessmentIcon fontSize="large" />,
    title: 'Impact Assessment',
    description: 'Measure and visualize the outsized impact of ecosystem players with comprehensive metrics.',
  },
  {
    icon: <MapIcon fontSize="large" />,
    title: 'Ecosystem Mapping',
    description: 'Visualize relationships and connections between stakeholders in your economic ecosystem.',
  },
  {
    icon: <TimelineIcon fontSize="large" />,
    title: 'Strategic Planning',
    description: 'Create collaborative roadmaps and strategic plans with clear milestones towards 2050.',
  },
  {
    icon: <HandshakeIcon fontSize="large" />,
    title: 'Collaboration Tools',
    description: 'Enable community cooperation with shared planning tools and real-time updates.',
  },
  {
    icon: <TrendingUpIcon fontSize="large" />,
    title: 'Progress Tracking',
    description: 'Monitor implementation and adjust strategies with data-driven insights.',
  },
];

const Landing: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.9)} 0%, ${alpha(
            theme.palette.secondary.main,
            0.9
          )} 100%)`,
          color: 'white',
          pt: 8,
          pb: 10,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
                Build Your Economic Future Together
              </Typography>
              <Typography variant="h5" paragraph sx={{ mb: 4, opacity: 0.9 }}>
                Map your community's economic ecosystem, identify key stakeholders, and create 
                strategic plans for sustainable growth by 2050.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/register')}
                  sx={{
                    bgcolor: 'white',
                    color: theme.palette.primary.main,
                    '&:hover': {
                      bgcolor: alpha('#fff', 0.9),
                    },
                  }}
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/login')}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      bgcolor: alpha('#fff', 0.1),
                    },
                  }}
                >
                  Sign In
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
                alt="Community collaboration"
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  boxShadow: theme.shadows[10],
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom fontWeight="bold">
          Everything You Need to Map Your Economic Ecosystem
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" paragraph sx={{ mb: 6 }}>
          Comprehensive tools to identify, analyze, and collaborate with key stakeholders in your community
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ color: theme.palette.primary.main, mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          bgcolor: theme.palette.grey[100],
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" component="h2" align="center" gutterBottom fontWeight="bold">
            Ready to Transform Your Community's Economy?
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" paragraph>
            Join communities around the world in building sustainable economic ecosystems for the future.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/register')}
              sx={{ px: 4, py: 1.5 }}
            >
              Start Building Your Ecosystem
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Landing;