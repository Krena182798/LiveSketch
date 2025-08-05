import {
  USER_LOADED, USER_LOADING, AUTH_ERROR,
  LOGIN_SUCCESS, LOGIN_FAIL,
  LOGOUT_SUCCESS,
  REGISTER_SUCCESS, REGISTER_FAIL,
  CLEAR_ERRORS
} from './types';

import { getBoards, clearBoards } from './boardActions';

// Clear all auth errors
export const clearErrors = () => ({ type: CLEAR_ERRORS });

// Load user
export const loadUser = (doLoadBoards) => async (dispatch, getState) => {
  dispatch(userLoading());

  const res = await fetch('/api/auth/user', tokenConfig(getState));

  let data = {};
  try {
    data = await res.json();
  } catch (e) {
    console.error('Invalid JSON in loadUser:', e);
  }

  if (!res.ok) return error(AUTH_ERROR, data, res, dispatch);

  ok(USER_LOADED, data, dispatch);
  if (doLoadBoards !== false) dispatch(getBoards());
};

// Register user
export const register = ({ name, email, password }) => async (dispatch, getState) => {
  dispatch(userLoading());

  const res = await fetch("/api/user", {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });

  let data = {};
  try {
    data = await res.json();
  } catch (e) {
    console.error('Invalid JSON in register:', e);
  }

  if (!res.ok) return error(REGISTER_FAIL, data, res, dispatch);

  ok(REGISTER_SUCCESS, data, dispatch);
  dispatch(getBoards());
};

// Login user
export const login = ({ name, password }) => async dispatch => {
  dispatch(userLoading());

  const res = await fetch("/api/auth", {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password })
  });

  let data = {};
  try {
    data = await res.json();
  } catch (e) {
    console.error('Invalid JSON in login:', e);
  }

  if (!res.ok) return error(LOGIN_FAIL, data, res, dispatch);

  ok(LOGIN_SUCCESS, data, dispatch);
  dispatch(getBoards());
};

// Logout user
export const logout = () => dispatch => {
  dispatch(clearBoards());
  dispatch({ type: LOGOUT_SUCCESS });
};

// Set loading state
export const userLoading = () => ({ type: USER_LOADING });

// Common error handler
const error = (type, data, res, dispatch) => {
  let errors;
  if (data.msg instanceof Array)
    errors = data.msg.map(msg => ({ msg, status: res.status }));
  else
    errors = [{ msg: data.msg || 'Unexpected error', status: res.status }];

  dispatch({ type, payload: { errors } });
};

// Common success handler
const ok = (type, data, dispatch) => {
  dispatch({ type, payload: data });
};

// Set token in headers
export const tokenConfig = getState => {
  const config = {
    headers: { 'Content-Type': 'application/json' }
  };
  const token = getState().auth.token;
  if (token) config.headers['x-auth-token'] = token;

  return config;
};