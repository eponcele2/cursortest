import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Stakeholder } from '../../types';

interface StakeholderState {
  stakeholders: Stakeholder[];
  currentStakeholder: Stakeholder | null;
  loading: boolean;
  error: string | null;
  filters: {
    type?: string;
    impact?: string;
    category?: string;
    search?: string;
  };
}

const initialState: StakeholderState = {
  stakeholders: [],
  currentStakeholder: null,
  loading: false,
  error: null,
  filters: {},
};

export const fetchStakeholders = createAsyncThunk(
  'stakeholder/fetchAll',
  async (params?: any) => {
    const response = await api.get('/stakeholders', { params });
    return response.data.data;
  }
);

export const fetchStakeholder = createAsyncThunk(
  'stakeholder/fetchOne',
  async (id: string) => {
    const response = await api.get(`/stakeholders/${id}`);
    return response.data.data;
  }
);

export const createStakeholder = createAsyncThunk(
  'stakeholder/create',
  async (data: Partial<Stakeholder>) => {
    const response = await api.post('/stakeholders', data);
    return response.data.data;
  }
);

export const updateStakeholder = createAsyncThunk(
  'stakeholder/update',
  async ({ id, data }: { id: string; data: Partial<Stakeholder> }) => {
    const response = await api.put(`/stakeholders/${id}`, data);
    return response.data.data;
  }
);

export const deleteStakeholder = createAsyncThunk(
  'stakeholder/delete',
  async (id: string) => {
    await api.delete(`/stakeholders/${id}`);
    return id;
  }
);

export const verifyStakeholder = createAsyncThunk(
  'stakeholder/verify',
  async (id: string) => {
    const response = await api.put(`/stakeholders/${id}/verify`);
    return response.data.data;
  }
);

const stakeholderSlice = createSlice({
  name: 'stakeholder',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch all
    builder
      .addCase(fetchStakeholders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStakeholders.fulfilled, (state, action) => {
        state.loading = false;
        state.stakeholders = action.payload;
      })
      .addCase(fetchStakeholders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch stakeholders';
      });

    // Fetch one
    builder
      .addCase(fetchStakeholder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStakeholder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentStakeholder = action.payload;
      })
      .addCase(fetchStakeholder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch stakeholder';
      });

    // Create
    builder
      .addCase(createStakeholder.fulfilled, (state, action) => {
        state.stakeholders.push(action.payload);
      });

    // Update
    builder
      .addCase(updateStakeholder.fulfilled, (state, action) => {
        const index = state.stakeholders.findIndex(s => s._id === action.payload._id);
        if (index !== -1) {
          state.stakeholders[index] = action.payload;
        }
        if (state.currentStakeholder?._id === action.payload._id) {
          state.currentStakeholder = action.payload;
        }
      });

    // Delete
    builder
      .addCase(deleteStakeholder.fulfilled, (state, action) => {
        state.stakeholders = state.stakeholders.filter(s => s._id !== action.payload);
      });

    // Verify
    builder
      .addCase(verifyStakeholder.fulfilled, (state, action) => {
        const index = state.stakeholders.findIndex(s => s._id === action.payload._id);
        if (index !== -1) {
          state.stakeholders[index] = action.payload;
        }
        if (state.currentStakeholder?._id === action.payload._id) {
          state.currentStakeholder = action.payload;
        }
      });
  },
});

export const { setFilters, clearFilters, clearError } = stakeholderSlice.actions;
export default stakeholderSlice.reducer;