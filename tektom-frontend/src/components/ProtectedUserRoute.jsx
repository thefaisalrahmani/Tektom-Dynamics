
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import API from "../Services/api";

function ProtectedUserRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const verifyUser = async () => {
      const token = localStorage.getItem("userToken");

      if (!token) {
        if (isMounted) setIsAuthenticated(false);
        return;
      }

      try {
        await API.get("/api/users/verify", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (isMounted) setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem("userToken");
        localStorage.removeItem("userInfo");

        window.dispatchEvent(new Event("userAuthChanged"));

        if (isMounted) setIsAuthenticated(false);
      }
    };

    verifyUser();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isAuthenticated === null) {
    return <div>Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedUserRoute;
