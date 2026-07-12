import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  const [currentView, setCurrentView] = useState("register");
  const handleLoginSuccess = (user)=>{
    window.location.href="https://cs.hrbust.edu.cn/"
  }
  return (
    <div>
      {currentView === "login" ? (
        //当被调用时 将当前视图切换成注册页
        <Login
          onSwitchToRegister={() => setCurrentView("register")}
          onLoginSuccess={handleLoginSuccess}
        ></Login>
      ) : (
        <Register onSwitchToLogin={() => setCurrentView("login")}></Register>
      )}
    </div>
  );
}
