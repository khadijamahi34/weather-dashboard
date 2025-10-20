import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_KEY = '36b8fce0562047a188c171333251910';

// ✅ Async thunk to fetch weather data (current)
export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (payload, { rejectWithValue }) => {
    try {
      let query = '';

      if (payload?.city) {
        query = encodeURIComponent(payload.city);
      } else if (payload?.lat && payload?.lon) {
        query = `${payload.lat},${payload.lon}`;
      } else {
        return rejectWithValue('No location provided');
      }

      // ✅ Correct WeatherAPI endpoint
      const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${query}&aqi=yes`;

      const res = await fetch(url);
      if (!res.ok) {
        const errData = await res.json();
        return rejectWithValue(errData.error?.message || 'Error fetching weather');
      }

      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'City not found';
      });
  },
});

export default weatherSlice.reducer;
