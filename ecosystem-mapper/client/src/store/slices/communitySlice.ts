import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { communityService } from '../../services/communityService';
import { Community } from '../../types';

interface CommunityState {
  communities: Community[];
  currentCommunity: Community | null;
  loading: boolean;
  error: string | null;
}

const initialState: CommunityState = {
  communities: [],
  currentCommunity: null,
  loading: false,
  error: null,
};

export const fetchCommunities = createAsyncThunk(
  'community/fetchAll',
  async () => {
    const data = await communityService.getCommunities();
    return data;
  }
);

export const fetchCommunity = createAsyncThunk(
  'community/fetchOne',
  async (id: string) => {
    const data = await communityService.getCommunity(id);
    return data;
  }
);

export const createCommunity = createAsyncThunk(
  'community/create',
  async (communityData: Partial<Community>) => {
    const data = await communityService.createCommunity(communityData);
    return data;
  }
);

export const updateCommunity = createAsyncThunk(
  'community/update',
  async ({ id, data }: { id: string; data: Partial<Community> }) => {
    const updated = await communityService.updateCommunity(id, data);
    return updated;
  }
);

const communitySlice = createSlice({
  name: 'community',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch all communities
    builder
      .addCase(fetchCommunities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommunities.fulfilled, (state, action) => {
        state.loading = false;
        state.communities = action.payload;
      })
      .addCase(fetchCommunities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch communities';
      });

    // Fetch single community
    builder
      .addCase(fetchCommunity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommunity.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCommunity = action.payload;
      })
      .addCase(fetchCommunity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch community';
      });

    // Create community
    builder
      .addCase(createCommunity.fulfilled, (state, action) => {
        state.communities.push(action.payload);
      });

    // Update community
    builder
      .addCase(updateCommunity.fulfilled, (state, action) => {
        const index = state.communities.findIndex(c => c._id === action.payload._id);
        if (index !== -1) {
          state.communities[index] = action.payload;
        }
        if (state.currentCommunity?._id === action.payload._id) {
          state.currentCommunity = action.payload;
        }
      });
  },
});

export const { clearError } = communitySlice.actions;
export default communitySlice.reducer;