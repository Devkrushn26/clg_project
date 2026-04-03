const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const { default: axios } = require("axios");
import { deleteCookie, setCookie } from "cookies-next";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const userRegister = createAsyncThunk(
  "userRegister",
  async (val: object) => {
    try {
      const createUser = await axios.post(`${BASE_URL}/user/register`, val);
      return createUser.data.message;
    } catch (error: any) {
      // Handle different error formats from backend
      const errorData = error.response?.data;
      if (errorData?.email && Array.isArray(errorData.email)) {
        throw errorData.email[0];
      } else if (errorData?.non_field_errors && Array.isArray(errorData.non_field_errors)) {
        throw errorData.non_field_errors[0];
      } else if (typeof errorData === 'string') {
        throw errorData;
      } else if (errorData?.message) {
        throw errorData.message;
      } else {
        throw "Registration failed. Please try again.";
      }
    }
  }
);

export const userLogin = createAsyncThunk("userLogin", async (val: object) => {
  try {
    const existingUser = await axios.post(`${BASE_URL}/user/login`, val);
    const data = existingUser?.data;
    localStorage.setItem("token", data.tokens.access);
    return data;
  } catch (error: any) {
    throw error.response?.data.errors;
  }
});

export const userLogout = createAsyncThunk("userLogout", async () => {
  try {
    deleteCookie("token");
    window.location.reload();
    return ;
  } catch (error: any) {
    throw error.response?.data.errors;
  }
});

export const getUserProfile = createAsyncThunk(
  "getUser",
  async (userToken: string) => {
    try {
      const existingUser = await axios.get(`${BASE_URL}/user/profile`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      localStorage.setItem("profile",existingUser.data.profile_image)
      const data = await existingUser.data;
      return data;
    } catch (error: any) {
      throw error?.response?.data;
    }
  }
);

interface UserUpdateData {
  userToken: string;
  updatedata: object;
}

export const updateUserProfile = createAsyncThunk(
  "updateUserProfile",
  async ({ userToken, updatedata }: UserUpdateData) => {
    try {
      const existingUser = await axios.patch(
        `${BASE_URL}/user/profile`,
        updatedata,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      const data = await existingUser.data;
      return data;
    } catch (error: any) {
      throw error?.response?.data;
    }
  }
);

const initialState = {
  token: [],
  user: [],
  error: null,
  userProfile: {},
};

const authSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state: any, action: any) => {
      state.token = null;
      state.user = null;
      deleteCookie("token");
    },
  },
  extraReducers: (builder: any) => {
    builder
      .addCase(userRegister.pending, (state: any) => {
        state.status = "loading";
      })
      .addCase(userRegister.fulfilled, (state: any, action: any) => {
        state.status = "succeeded";
      })
      .addCase(userRegister.rejected, (state: any, action: any) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(userLogin.pending, (state: any) => {
        state.status = "loading";
      })
      .addCase(userLogin.fulfilled, (state: any, action: any) => {
        state.status = "succeeded";
        // console.log("action", action)
        // state.userProfile = action.payload.user
        state.token = action.payload.tokens?.access;
        setCookie("token", action.payload.tokens?.access);
      })
      .addCase(userLogin.rejected, (state: any, action: any) => {
        state.status = "failed";
        state.error = action.error;
      })
      .addCase(getUserProfile.pending, (state: any) => {
        state.status = "loading";
      })
      .addCase(getUserProfile.fulfilled, (state: any, action: any) => {
        state.status = "succeeded";
        state.userProfile = { ...action.payload };
      })
      .addCase(getUserProfile.rejected, (state: any, action: any) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(updateUserProfile.pending, (state: any) => {
        state.status = "loading";
      })
      .addCase(updateUserProfile.fulfilled, (state: any, action: any) => {
        state.status = "succeeded";
        state.userProfile = { ...action.payload };
      })
      .addCase(updateUserProfile.rejected, (state: any, action: any) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(userLogout.fulfilled, (state: any, action: any) => {
        return {};
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
