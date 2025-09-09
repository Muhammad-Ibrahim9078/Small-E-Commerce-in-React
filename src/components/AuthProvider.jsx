import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/FirebaseAuth";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function AuthProvider() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <img
            src="https://cdn.pixabay.com/animation/2023/10/08/03/19/03-19-26-213_512.gif"
            alt="Loading"
            width="150"
            className="mx-auto"
          />
          <p className="mt-4 text-lg font-semibold">Checking login status...</p>
        </div>
      </div>
    );
  }

  // Restrict dashboard if not logged in
  if (!user && location.pathname === "/dashboard") {
    return <Navigate to="/login" replace />;
    
  }

  // Restrict login/signup if logged in
  if (user && (location.pathname === "/login" || location.pathname === "/signup")) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet context={{ user }} />;
}

export default AuthProvider;
