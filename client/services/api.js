import axios from 'axios';

export const api = axios.create({
  baseUR: 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});
