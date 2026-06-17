import PropTypes from "prop-types";
import { useReducer } from "react";
import { useCallback, useEffect, useMemo } from "react";

import { AuthContext } from "./auth-context";
import axios, { endpoints } from "../utils/axios";
import { setSession, updateSession } from "./utils";

const initialState = {
  user: null,
  loading: true,
  updating_user_info_status: false,
  open_message_status: false,
  message_data: {},
  updating_user_info_loading_state: false,
  update_password_loading_state: false,
  user_login_loading_state: false,
  user_info_edit_dialog_open_state: false,
};

const reducer = (state, action) => {
  if (action.type === "INITIAL") {
    return {
      ...state,
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === "LOGIN") {
    return {
      ...state,
      user: action.payload.user,
      open_message_status: true,
      message_data: { severity: "success", message: action.message },
    };
  }
  if (action.type === "LOGOUT") {
    return {
      ...state,
      user: null,
      open_message_status: true,
      message_data: { severity: "success", message: action.message },
    };
  }

  if (action.type === "USER_INFO_EDIT_DIALOG_OPEN") {
    return {
      ...state,
      user_info_edit_dialog_open_state: true,
    };
  }

  if (action.type === "USER_INFO_EDIT_DIALOG_CLOSE") {
    return {
      ...state,
      user_info_edit_dialog_open_state: false,
    };
  }

  if (action.type === "UPDATE_USER_INFO") {
    return {
      ...state,
      user: action.payload,
      updating_user_info_loading_state: false,
      open_message_status: true,
      message_data: { severity: "success", message: action.message },
      user_info_edit_dialog_open_state: false,
    };
  }

  if (action.type === "CLOSE_MESSAGE") {
    return {
      ...state,
      open_message_status: false,
      message_data: {},
    };
  }

  if (action.type === "UPDATING_USER_INFO_STATUS") {
    return {
      ...state,
      updating_user_info_loading_state: action.payload,
    };
  }

  if (action.type === "PASSWORD_UPDATE_LOADING") {
    return {
      ...state,
      update_password_loading_state: action.payload,
    };
  }

  if (action.type === "CHANGE_PASSWORD") {
    return {
      ...state,
      message_data: { severity: "success", message: action.message },
      open_message_status: true,
      update_password_loading_state: false,
    };
  }

  if (action.type === "CHANGE_PASSWORD_ERROR") {
    return {
      ...state,
      message_data: { severity: "error", message: action.message },
      update_password_loading_state: false,
      open_message_status: true,
    };
  }

  if (action.type === "USER_LOGIN_LOADING") {
    return {
      ...state,
      user_login_loading_state: action.payload,
    };
  }

  if (action.type === "LOGIN_ERROR") {
    return {
      ...state,
      message_data: { severity: "error", message: action.message },
      open_message_status: true,
      user_login_loading_state: false,
    };
  }

  return state;
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const initialize = useCallback(async () => {
    try {
      const accessToken = sessionStorage.getItem("accessToken");
      const user = JSON.parse(sessionStorage.getItem("userData"));

      if (accessToken) {
        setSession(accessToken, JSON.stringify(user));

        dispatch({
          type: "INITIAL",
          payload: {
            user,
          },
        });
      } else {
        dispatch({
          type: "INITIAL",
          payload: {
            user: null,
          },
        });
      }
    } catch (error) {
      sessionStorage.removeItem("accessToken");
      console.log(error);
      dispatch({
        type: "INITIAL",
        payload: {
          user: null,
        },
      });
    }
  }, []);

  // User Login
  const user_login = useCallback(async (data) => {
    try {
      dispatch({ type: "USER_LOGIN_LOADING", payload: true });
      const response = await axios.post(endpoints.auth.user_auth, data);
      const { accessToken, userData, message } = response.data;

      setSession(accessToken, JSON.stringify(userData));

      dispatch({
        type: "LOGIN",
        payload: {
          user: {
            ...userData,
          },
        },
        message: message,
      });
    } catch (err) {
      dispatch({
        type: "LOGIN_ERROR",
        message: err.message,
      });
    }
  }, []);

  //User Logout
  const user_logout = useCallback(async () => {
    setSession(null);
    dispatch({
      type: "LOGOUT",
      message: "User log out!",
    });
  }, []);

  // Change user info
  const user_info_dialog_open = useCallback(() => {
    dispatch({
      type: "USER_INFO_EDIT_DIALOG_OPEN",
    });
  }, []);

  const user_info_dialog_close = useCallback(() => {
    dispatch({
      type: "USER_INFO_EDIT_DIALOG_CLOSE",
    });
  }, []);

  const change_user_info = useCallback(async (userInfo) => {
    dispatch({ type: "UPDATING_USER_INFO_STATUS", payload: true });
    const response = await axios.put(endpoints.auth.change_user_info, userInfo);
    const { data, message } = response.data;
    updateSession(JSON.stringify(data));

    dispatch({
      type: "UPDATE_USER_INFO",
      payload: data,
      message: message,
    });
  }, []);

  const close_message = useCallback(() => {
    dispatch({
      type: "CLOSE_MESSAGE",
    });
  }, []);

  // Change password
  const change_password = useCallback(async (passwordData) => {
    try {
      dispatch({ type: "PASSWORD_UPDATE_LOADING", payload: true });
      const response = await axios.put(
        endpoints.auth.change_password,
        passwordData,
      );
      const { message } = response.data;

      dispatch({
        type: "CHANGE_PASSWORD",
        message: message,
      });
    } catch (err) {
      dispatch({
        type: "CHANGE_PASSWORD_ERROR",
        message: err.message,
      });
    }
  }, []);

  const checkAuthenticated = state.user ? "authenticated" : "unauthenticated";

  const status = state.loading ? "loading" : checkAuthenticated;

  useEffect(() => {
    initialize();
  }, [initialize]);

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      loading: status === "loading",
      authenticated: status === "authenticated",
      unauthenticated: status === "unauthenticated",
      updating_user_info_status: state.updating_user_info_status,
      open_message_status: state.open_message_status,
      message_data: state.message_data,
      updating_user_info_loading_state: state.updating_user_info_loading_state,
      update_password_loading_state: state.update_password_loading_state,
      user_login_loading_state: state.user_login_loading_state,
      user_info_edit_dialog_open_state: state.user_info_edit_dialog_open_state,

      user_login,
      user_logout,
      change_user_info,
      close_message,
      change_password,
      user_info_dialog_open,
      user_info_dialog_close,
    }),
    [
      state.user,
      status,
      state.updating_user_info_status,
      state.open_message_status,
      state.message_data,
      state.updating_user_info_loading_state,
      state.update_password_loading_state,
      state.user_login_loading_state,
      state.user_info_edit_dialog_open_state,

      user_login,
      user_logout,
      change_user_info,
      close_message,
      change_password,
      user_info_dialog_open,
      user_info_dialog_close,
    ],
  );

  return (
    <AuthContext.Provider value={memoizedValue}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.prototypes = {
  children: PropTypes.node,
};
