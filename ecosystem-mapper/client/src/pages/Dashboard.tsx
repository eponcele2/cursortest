import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Paper,
  LinearProgress,
  Chip,
  Avatar,
  useTheme,
} from '@mui/material';
import {
  Groups as GroupsIcon,
  Business as BusinessIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { RootState, AppDispatch } from '../store';
import { fetchStakeholders } from '../store/slices/stakeholderSlice';
import { fetchStrategicPlans } from '../store/slices/strategicPlanSlice';

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { stakeholders } = useSelector((state: RootState) => state.stakeholder);
  const { plans } = useSelector((state: RootState) => state.strategicPlan);

  useEffect(() => {
    if (user?.community) {
      dispatch(fetchStakeholders({ community: user.community }));
      dispatch(fetchStrategicPlans({ community: user.community }));
    }
  }, [dispatch, user]);

  // Calculate statistics
  const stats = {
    totalStakeholders: stakeholders.length,
    individuals: stakeholders.filter(s => s.type === 'individual').length,
    initiatives: stakeholders.filter(s => s.type === 'initiative').length,
    institutions: stakeholders.filter(s => s.type === 'institution').length,
    activePlans: plans.filter(p => p.status === 'active').length,
    draftPlans: plans.filter(p => p.status === 'draft').length,
  };

  // Impact distribution data
  const impactData = [
    { name: 'Low', value: stakeholders.filter(s => s.impact.level === 'low').length },
    { name: 'Medium', value: stakeholders.filter(s => s.impact.level === 'medium').length },
    { name: 'High', value: stakeholders.filter(s => s.impact.level === 'high').length },
    { name: 'Transformative', value: stakeholders.filter(s => s.impact.level === 'transformative').length },
  ];

  // Stakeholder type data
  const typeData = [
    { name: 'Individuals', value: stats.individuals },
    { name: 'Initiatives', value: stats.initiatives },
    { name: 'Institutions', value: stats.institutions },
  ];

  const COLORS = {
    low: '#94a3b8',
    medium: '#3b82f6',
    high: '#10b981',
    transformative: '#8b5cf6',
  };

  const TYPE_COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Welcome back, {user?.name}! Here's an overview of your community's economic ecosystem.
      </Typography>

      {/* Quick Actions */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            variant="contained"
            fullWidth
            startIcon={<AddIcon />}
            onClick={() => navigate('/stakeholders')}
            sx={{ py: 1.5 }}
          >
            Add Stakeholder
          </Button>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Button
            variant="outlined"
            fullWidth
            startIcon={<AssignmentIcon />}
            onClick={() => navigate('/plans/new')}
            sx={{ py: 1.5 }}
          >
            Create Plan
          </Button>
        </Grid>
      </Grid>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
                  <GroupsIcon />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Total Stakeholders
                  </Typography>
                  <Typography variant="h4">{stats.totalStakeholders}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: theme.palette.success.main, mr: 2 }}>
                  <BusinessIcon />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Institutions
                  </Typography>
                  <Typography variant="h4">{stats.institutions}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: theme.palette.warning.main, mr: 2 }}>
                  <TrendingUpIcon />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Initiatives
                  </Typography>
                  <Typography variant="h4">{stats.initiatives}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: theme.palette.secondary.main, mr: 2 }}>
                  <AssignmentIcon />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Active Plans
                  </Typography>
                  <Typography variant="h4">{stats.activePlans}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Impact Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill={theme.palette.primary.main}>
                  {impactData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Stakeholder Types
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={TYPE_COLORS[index % TYPE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Plans */}
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Recent Strategic Plans</Typography>
          <Button
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/plans')}
          >
            View All
          </Button>
        </Box>
        {plans.slice(0, 3).map((plan) => (
          <Card key={plan._id} sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <Box>
                  <Typography variant="h6">{plan.title}</Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {plan.description.substring(0, 150)}...
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip
                      label={plan.status}
                      size="small"
                      color={plan.status === 'active' ? 'success' : 'default'}
                    />
                    <Chip
                      label={`${plan.milestones.length} milestones`}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </Box>
                <Button
                  size="small"
                  onClick={() => navigate(`/plans/${plan._id}`)}
                >
                  View
                </Button>
              </Box>
              {plan.milestones.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Overall Progress
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={
                      (plan.milestones.filter(m => m.status === 'completed').length /
                        plan.milestones.length) *
                      100
                    }
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Paper>
    </Box>
  );
};

export default Dashboard;