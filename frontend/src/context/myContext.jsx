import React, { useState, createContext, useEffect } from "react";
import axios from "axios";
import { tokenStore } from "../utils/tokenStore";

export const CreateContext = createContext();

export const CreateContextProvider = (props) => {
  const [isLoggedIn, setLoggedIn] = useState(localStorage.getItem("loginstatus") === "true");
  const [AccessToken, setAccessToken] = useState("");
  const [RefreshToken, setRefreshToken] = useState(localStorage.getItem("refreshToken") || "");
  const [user, setUser] = useState(localStorage.getItem("userName") || "");
  const [Email, setEmail] = useState(localStorage.getItem("email") || "");
  const [uId,setuId] = useState('');
  const [adminId,setAdminId] = useState('');

  const [profile,setProfile] = useState(localStorage.getItem("profilePic") || '');
  
  const [Role,setRole] = useState(localStorage.getItem("role") || '')
  const [verified,isVerified] = useState(false);
  const [ nId,setnId] = useState(localStorage.getItem("noteId")||"");

  useEffect(() => {
    localStorage.setItem("loginstatus", isLoggedIn);
  }, [isLoggedIn]); 

  useEffect(() => {
    tokenStore.setAccessToken(AccessToken);
  }, [AccessToken]);

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

    const hydrate = async () => {
      const storedRefreshToken = localStorage.getItem("refreshToken");
      if (!storedRefreshToken) {
        setLoggedIn(false);
        setAccessToken("");
        return;
      }

      try {
        const res = await axios.get(`${apiBaseUrl}/getAccessToken`, {
          headers: {
            Authorization: `Bearer ${storedRefreshToken}`,
          },
        });

        if (res.data?.success && res.data?.accessToken) {
          setAccessToken(res.data.accessToken);
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
          setAccessToken("");
        }
      } catch {
        setLoggedIn(false);
        setAccessToken("");
      }
    };

    hydrate();
  }, []);

  const LoggedIn = () => {
    setLoggedIn(true);
  };

  const Logout = () => {
    setLoggedIn(false);
    setAccessToken('');
    setRefreshToken('');
    setUser('');
    setProfile('')
    setRole('');
    setnId('');
    localStorage.removeItem("loginstatus");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("profilePic");
    localStorage.removeItem("role");
    localStorage.removeItem("noteId")
  };

  return (
    <CreateContext.Provider value={{ isLoggedIn, setLoggedIn, LoggedIn, Logout, AccessToken, setAccessToken, RefreshToken, setRefreshToken, user, setUser,Email,setEmail,profile,setProfile,verified,isVerified,Role,setRole,nId,setnId,uId,setuId,adminId,setAdminId}}>
      {props.children}
    </CreateContext.Provider>
  );
};
