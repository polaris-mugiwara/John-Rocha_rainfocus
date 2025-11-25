import "../styles/layout.scss";

export default function Header() {
  return (
    <div className="header-area">
        <div className="event-info">
            <img src="/icons/event-icon.png" className="event-img" alt="" />

            <div className="event-text">
            <h2>RainFocus Summit</h2>
            <p>December 15th<br />Lehi, Utah</p>
            </div>
        </div>

        <button className="edit-btn">Edit event</button>
    </div>

  );
}

