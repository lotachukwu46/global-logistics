import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

// Pages
import About from "./pages/About";
import Consultation from "./pages/Consultation";
import Documentation from "./pages/Documentation";
import Home from "./pages/Home";
import Payments from "./pages/Payments";

// Work Permits
import CanadaLMIA from "./pages/WorkPermits/CanadaLMIA";
import GermanyOpportunity from "./pages/WorkPermits/GermanyOpportunity";
import WorkPermitsOverview from "./pages/WorkPermits/Overview";
import FranceSchengen from "./pages/WorkPermits/Schengen/France";
import GermanySchengen from "./pages/WorkPermits/Schengen/Germany";
import SchengenIndex from "./pages/WorkPermits/Schengen/Index";
import ItalySchengen from "./pages/WorkPermits/Schengen/Italy";
import NetherlandsSchengen from "./pages/WorkPermits/Schengen/Netherlands";
import PolandSchengen from "./pages/WorkPermits/Schengen/Poland";
import USANCLEX from "./pages/WorkPermits/USANclex";

// Travel & Logistics
import CredentialEvaluation from "./pages/CredentialEvaluation";
import AirFreight from "./pages/Logistics/AirFreight";
import Customs from "./pages/Logistics/Customs";
import LogisticsOverview from "./pages/Logistics/Overview";
import RoadTransport from "./pages/Logistics/RoadTransport";
import SeaCargo from "./pages/Logistics/SeaCargo";
import Flights from "./pages/TravelServices/Flights";
import Hotels from "./pages/TravelServices/Hotels";
import VisaAssistance from "./pages/TravelServices/VisaAssistance";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Core pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/payments" element={<Payments />} />
        <Route
          path="/credential-evaluation"
          element={<CredentialEvaluation />}
        />

        {/* Work Permits */}
        <Route path="/work-permits" element={<WorkPermitsOverview />} />
        <Route path="/work-permits/schengen" element={<SchengenIndex />} />
        <Route
          path="/work-permits/schengen/germany"
          element={<GermanySchengen />}
        />
        <Route
          path="/work-permits/schengen/france"
          element={<FranceSchengen />}
        />
        <Route
          path="/work-permits/schengen/netherlands"
          element={<NetherlandsSchengen />}
        />
        <Route
          path="/work-permits/schengen/italy"
          element={<ItalySchengen />}
        />
        <Route
          path="/work-permits/schengen/poland"
          element={<PolandSchengen />}
        />
        <Route path="/work-permits/canada-lmia" element={<CanadaLMIA />} />
        <Route
          path="/work-permits/germany-opportunity"
          element={<GermanyOpportunity />}
        />
        <Route path="/work-permits/usa-nclex" element={<USANCLEX />} />

        {/* Travel Services */}
        <Route path="/travel-services/flights" element={<Flights />} />
        <Route path="/travel-services/hotels" element={<Hotels />} />
        <Route
          path="/travel-services/visa-assistance"
          element={<VisaAssistance />}
        />

        {/* Logistics */}
        <Route path="/logistics" element={<LogisticsOverview />} />
        <Route path="/logistics/air-freight" element={<AirFreight />} />
        <Route path="/logistics/sea-cargo" element={<SeaCargo />} />
        <Route path="/logistics/road-transport" element={<RoadTransport />} />
        <Route path="/logistics/customs" element={<Customs />} />
      </Routes>
      <Footer />
    </Router>
  );
}
