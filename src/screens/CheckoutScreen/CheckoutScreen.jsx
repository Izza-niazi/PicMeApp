import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { getPackageById } from "../../api/api";
import PackageCard from "../../components/PackageCard";
import PaymentMethodCard from "../../components/PaymentMethodCard/PaymentMethodCard";
import "./CheckoutScreen.css";

export default function CheckoutScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (location.state?.packageData) {
      setPackageData(location.state.packageData);
      return;
    }
    const packageId = new URLSearchParams(location.search).get("packageId");
    if (!packageId) {
      navigate("/");
      return;
    }
    fetchPackage(packageId);
  }, [location]);

  const fetchPackage = async (packageId) => {
    try {
      setLoading(true);
      const response = await getPackageById(packageId);
      if (response.success) setPackageData(response.data);
      else setError(response.message || "Failed to load package");
    } catch {
      setError("Network error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <div className="checkout-loading">Loading package details...</div>;
  if (error) return <div className="checkout-error">Error: {error}</div>;

  const handleContinue = () => {
    navigate("/schedule", { state: { packageData } });
  };

  return (
    <div className="checkout-page">
      <Header />
      <div className="checkout-frame">
        <h2 className="checkout-title">Payment Details</h2>
        <div className="checkout-body">
          <section>
            {packageData && (
              <PackageCard
                packageData={packageData}
                size="large"
                isSelected={true}
              />
            )}
          </section>
          <section className="payment-panel-section">
            <PaymentMethodCard onContinue={handleContinue} />
          </section>
        </div>
      </div>
    </div>
  );
}
