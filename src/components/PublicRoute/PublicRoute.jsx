import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getAccessToken } from "../../utils/localStorage";

export default function PublicRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    (async () => {
      const token = await getAccessToken();
      setOk(!!token);
      setChecking(false);
    })();
  }, []);

  if (checking) return null;
  return ok ? <Navigate to="/chooselocation" replace /> : children;
}
