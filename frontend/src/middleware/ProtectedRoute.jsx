import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { CreateContext } from '../context/myContext';


const ProtectedRoute = ({ children }) => {
  const token=localStorage.getItem("accessToken");
  const role=localStorage.getItem("role");
  const loginstatus=localStorage.getItem("loginstatus");
  
  // const { isLoggedIn,AccessToken} = useContext(CreateContext);

  if (!loginstatus || !token) {
    return <Navigate to="/login" />;
  }
  

  return children;
};

export default ProtectedRoute;
