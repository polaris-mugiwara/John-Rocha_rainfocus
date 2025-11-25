import "../styles/sidebar.scss";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="top">
        <img src="/icons/rf-logo.svg" className="rf-icon" alt="RainFocus logo" />
      </div>

      <div className="middle">
        <img src="/icons/event-icon.png" className="nav-icon" alt="Home icon" />
      </div>

      <div className="bottom">
        <div className="avatar">FL</div>
      </div>
    </div>
  );
}
