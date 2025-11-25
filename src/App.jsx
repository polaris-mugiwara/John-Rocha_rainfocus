import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StepCard from "./components/StepCard";
import WideCard from "./components/WideCard";
import PortalCard from "./components/PortalCard";

import "./styles/globals.scss";
import "./styles/layout.scss";
import "./styles/cards.scss";

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Header />

        <h1 className="section-title">Event setup guide</h1>
        <p className="section-subtitle">
          See the available list of modules below. We suggest starting with the attendee module.
        </p>

        <div className="divider" />
        <div className="module-heading">
            <img src="/icons/attendee.svg" alt="Attendee icon" className="module-icon" />
            <h2>Attendee</h2>
        </div>

        {/* STEP 1 */}
        <h3 className="step-title">
          Step 1: <span>Base settings.</span>
        </h3>
        <WideCard />

        {/* STEP 2 */}
        <h3 className="step-title step-2-title">Step 2: <span>Build registration workflows.</span></h3>

        <div className="card-grid">

        <StepCard 
            icon="/icons/registration.svg"
            title="Attendee Registration"
            desc="Start by creating a general registration workflow"
        />

        <StepCard 
            icon="/icons/registration.svg"
            title="Attendee Registration"
            desc="Start by creating a general registration workflow"
        />

        <StepCard 
            icon="/icons/registration.svg"
            title="Attendee Registration"
            desc="Start by creating a general registration workflow"
        />

        {/* ADD CARD*/}
        <div className="step-card add-card card">
            <img src="/icons/add.svg" className="icon-add" alt="Add workflow" />
            <p>Add Registration Workflow</p>
        </div>

        </div>

        {/* STEP 3 */}
        <h3 className="step-title step-3-title">Step 3: <span>Design post-registration experiences.</span></h3>
        <div className="card-grid ">
          <PortalCard />
        </div>
      </div>
    </div>
  );
}
