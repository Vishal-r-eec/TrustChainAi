import "./App.css";

import KYCSection from "./components/KYCSection";
import FaceVerificationSection from "./components/FaceVerificationSection";
import LivenessSection from "./components/LivenessSection";
import DeviceTrustSection from "./components/DeviceTrustSection";
import BehaviorSection from "./components/BehaviorSection";
import TrustDashboard from "./components/TrustDashboard";

function App() {
  return (
    <div className="container">

      <h1>TrustChain AI</h1>

      <KYCSection />

      <FaceVerificationSection />

      <LivenessSection />

      <DeviceTrustSection />

      <BehaviorSection />

      <TrustDashboard />

    </div>
  );
}

export default App;