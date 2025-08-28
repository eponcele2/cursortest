import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import communityReducer from './slices/communitySlice';
import stakeholderReducer from './slices/stakeholderSlice';
import strategicPlanReducer from './slices/strategicPlanSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    community: communityReducer,
    stakeholder: stakeholderReducer,
    strategicPlan: strategicPlanReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;