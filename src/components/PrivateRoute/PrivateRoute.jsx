import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getAccessToken } from "../../utils/localStorage";

export default function PrivateRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    (async () => {
      const token = await getAccessToken();
      setOk(!!token);
      setChecking(false);
    })();
  }, []);

  if (checking) return null; // you can add a loader/spinner here
  return ok ? children : <Navigate to="/login" replace />;
}
