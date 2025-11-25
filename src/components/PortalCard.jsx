export default function PortalCard() {
  return (
      <>
          <div className="portal-card card">
              <div className="portal-header">
                  <img src="/icons/portal.svg" className="portal-icon" alt="portal" />
                  <h4>Attendee Portal</h4>
              </div>
              <p>Manage the portal attendees will see after registration.</p>
          </div>

          <div className="card card-hidden"></div>
          <div className="card card-hidden"></div>
          <div className="card card-hidden"></div>
      </>
  );
}