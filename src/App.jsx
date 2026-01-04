import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <Navbar />
      <Hero />

      {/* Hero Section */}
      <section>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <h2>Strong. Stylish. Reliable.</h2>
          <p style={{ maxWidth: "600px" }}>
            We manufacture high-quality wooden doors using teak wood, plywood,
            and custom designs suitable for homes, offices, and commercial spaces.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "60px 24px"
        }}>
          <h2>Our Products</h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
            marginTop: "24px"
          }}>
            <div style={{ border: "1px solid #ccc", padding: "20px" }}>
              <h3>Teak Wood Doors</h3>
              <p>Premium quality teak doors with long durability.</p>
            </div>

            <div style={{ border: "1px solid #ccc", padding: "20px" }}>
              <h3>Plywood Doors</h3>
              <p>Cost-effective and strong doors for modern homes.</p>
            </div>

            <div style={{ border: "1px solid #ccc", padding: "20px" }}>
              <h3>Designer Doors</h3>
              <p>Custom designed doors to match your interiors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "60px 24px"
        }}>
          <h2>Contact Us</h2>
          <p>📞 Phone: +91 9843113851</p>
          <p>📍 Location: Trichy,Tamil Nadu, India</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
          textAlign: "center"
        }}>
          © {new Date().getFullYear()} Sudarsan Doors. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default App;