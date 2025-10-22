import { observer } from "mobx-react-lite";
import React, { useEffect } from "react";
import { authStore } from "Stores/AuthStore";

const Login = observer(() => {
  const { loading, isLoggedIn, error, checkLoginStatus } = authStore;

  useEffect(() => {
    checkLoginStatus(); 
  }, [checkLoginStatus]);

  if (loading) return <div>Checking login status...</div>;

  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

  if (isLoggedIn) {
    return <div>✅ User is logged in!</div>;
  }

  return <div>🔒 Please log in</div>;
});

export default Login;
