import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { StrategicPlan } from '../../types';

interface StrategicPlanState {
  plans: StrategicPlan[];
  currentPlan: StrategicPlan | null;
  loading: boolean;
  error: string | null;
}

const initialState: StrategicPlanState = {
  plans: [],
  currentPlan: null,
  loading: false,
  error: null,
};

export const fetchStrategicPlans = createAsyncThunk(
  'strategicPlan/fetchAll',
  async (params?: any) => {
    const response = await api.get('/strategic-plans', { params });
    return response.data.data;
  }
);

export const fetchStrategicPlan = createAsyncThunk(
  'strategicPlan/fetchOne',
  async (id: string) => {
    const response = await api.get(`/strategic-plans/${id}`);
    return response.data.data;
  }
);

export const createStrategicPlan = createAsyncThunk(
  'strategicPlan/create',
  async (data: Partial<StrategicPlan>) => {
    const response = await api.post('/strategic-plans', data);
    return response.data.data;
  }
);

export const updateStrategicPlan = createAsyncThunk(
  'strategicPlan/update',
  async ({ id, data }: { id: string; data: Partial<StrategicPlan> }) => {
    const response = await api.put(`/strategic-plans/${id}`, data);
    return response.data.data;
  }
);

export const deleteStrategicPlan = createAsyncThunk(
  'strategicPlan/delete',
  async (id: string) => {
    await api.delete(`/strategic-plans/${id}`);
    return id;
  }
);

export const addComment = createAsyncThunk(
  'strategicPlan/addComment',
  async ({ planId, text }: { planId: string; text: string }) => {
    const response = await api.post(`/strategic-plans/${planId}/comments`, { text });
    return response.data.data;
  }
);

export const updateMilestone = createAsyncThunk(
  'strategicPlan/updateMilestone',
  async ({ planId, milestoneId, data }: { planId: string; milestoneId: string; data: any }) => {
    const response = await api.put(`/strategic-plans/${planId}/milestones/${milestoneId}`, data);
    return response.data.data;
  }
);

const strategicPlanSlice = createSlice({
  name: 'strategicPlan',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch all
    builder
      .addCase(fetchStrategicPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStrategicPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload;
      })
      .addCase(fetchStrategicPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch strategic plans';
      });

    // Fetch one
    builder
      .addCase(fetchStrategicPlan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStrategicPlan.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPlan = action.payload;
      })
      .addCase(fetchStrategicPlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch strategic plan';
      });

    // Create
    builder
      .addCase(createStrategicPlan.fulfilled, (state, action) => {
        state.plans.push(action.payload);
      });

    // Update
    builder
      .addCase(updateStrategicPlan.fulfilled, (state, action) => {
        const index = state.plans.findIndex(p => p._id === action.payload._id);
        if (index !== -1) {
          state.plans[index] = action.payload;
        }
        if (state.currentPlan?._id === action.payload._id) {
          state.currentPlan = action.payload;
        }
      });

    // Delete
    builder
      .addCase(deleteStrategicPlan.fulfilled, (state, action) => {
        state.plans = state.plans.filter(p => p._id !== action.payload);
      });

    // Add comment
    builder
      .addCase(addComment.fulfilled, (state, action) => {
        if (state.currentPlan?._id === action.payload._id) {
          state.currentPlan = action.payload;
        }
      });

    // Update milestone
    builder
      .addCase(updateMilestone.fulfilled, (state, action) => {
        if (state.currentPlan?._id === action.payload._id) {
          state.currentPlan = action.payload;
        }
      });
  },
});

export const { clearError } = strategicPlanSlice.actions;
export default strategicPlanSlice.reducer;