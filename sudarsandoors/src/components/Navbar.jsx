function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-container">

        {/* Left brand */}
        <div className="brand"><strong>SSD</strong></div>

        {/* Center nav */}
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Gallery</a>
          <a href="#">Contact Us</a>
        </nav>

        {/* Right CTA */}
        <button className="nav-cta">
          Learn More →
        </button>

      </div>
    </header>
  );
}

export default Navbar;
