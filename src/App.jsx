import { useState } from "react";

function App() {
  const [selectedSection, setSelectedSection] = useState("home");
  const [selectedImage, setSelectedImage] = useState(null);

  const homePhotos = ["/home1.jpg", "/home2.jpg", "/home3.jpg", "/home4.jpg"];

  const trips = {
    "turkiye-2025": {
      title: "Türkiye 2025",
      photos: [
        "/turkiye1.jpg",
        "/turkiye2.jpg",
        "/turkiye3.jpg",
        "/turkiye4.jpg",
        "/turkiye5.jpg",
        "/turkiye6.jpg",
        "/turkiye7.jpg",
        "/turkiye8.jpg",
      ],
    },

    "cabo-2024": {
      title: "Cabo, Mexico 2024",
      photos: [
        "/cabo1.jpg",
        "/cabo2.jpg",
        "/cabo3.jpg",
        "/cabo4.jpg",
        "/cabo5.jpg",
        "/cabo6.jpg",
        "/cabo7.jpg",
        "/cabo8.jpg",
        "/cabo9.jpg",
      ],
    },

    "prague-2025": {
      title: "Prague, Czech Republic 2025",
      photos: [
        "/prague1.jpg",
        "/prague2.jpg",
        "/prague3.jpg",
        "/prague4.jpg",
        "/prague5.jpg",
        "/prague6.jpg",
        "/prague7.jpg",
        "/prague8.jpg",
        "/prague9.jpg",
        "/prague10.jpg",
        "/prague11.jpg",
        "/prague12.jpg",
      ],
    },
  };

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;700&display=swap');

          html, body, #root {
            margin: 0;
            padding: 0;
            width: 100%;
            min-height: 100%;
            background: #000;
            overflow-x: hidden;
          }

          * {
            box-sizing: border-box;
          }

          body {
            background: #000 !important;
          }
        `}
      </style>

      <div style={page}>
        <aside style={sidebar}>
          <div>
            <h1 style={logo}>
              SELIN
              <br />
              BEYAZYILDIRIM
            </h1>

            <p style={smallText}>PHOTOGRAPHER</p>
          </div>

          <nav style={nav}>
            <button onClick={() => setSelectedSection("home")} style={navButton}>
              Home
            </button>

            <button
              onClick={() => setSelectedSection("turkiye-2025")}
              style={navButton}
            >
              Türkiye 2025
            </button>

            <button
              onClick={() => setSelectedSection("cabo-2024")}
              style={navButton}
            >
              Cabo, Mexico 2024
            </button>

            <button
              onClick={() => setSelectedSection("prague-2025")}
              style={navButton}
            >
              Prague, Czech Republic 2025
            </button>

            <button onClick={() => setSelectedSection("about")} style={navButton}>
              About / Contact
            </button>
          </nav>

          <div style={footer}>
            <p>© SELIN BEYAZYILDIRIM</p>
            <p>ALL RIGHTS RESERVED</p>
          </div>
        </aside>

        <main style={main}>
          {selectedSection === "home" && (
            <section style={homeGrid}>
              {homePhotos.map((photo, index) => (
                <img
                  key={index}
                  src={photo}
                  alt=""
                  style={squarePhoto}
                  onClick={() => setSelectedImage(photo)}
                />
              ))}
            </section>
          )}

          {trips[selectedSection] && (
            <section style={tripPage}>
              <h2 style={tripTitle}>{trips[selectedSection].title}</h2>

              <div style={tripGallery}>
                {trips[selectedSection].photos.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt=""
                    style={tripPhoto}
                    onClick={() => setSelectedImage(photo)}
                  />
                ))}
              </div>
            </section>
          )}

          {selectedSection === "about" && (
            <section style={aboutBox}>
              <p style={label}>ABOUT THE ARTIST</p>

              <p style={aboutText}>
                Selin Beyazyildirim is a Turkish American Information Systems
                student at Cal Poly San Luis Obispo with a love for storytelling
                through photography. Inspired by film, music, travel, and quiet
                everyday moments, her work captures little fragments of life
                that feel nostalgic, dreamy, and alive.
              </p>

              <p style={aboutText}>
                Through her photography, she hopes to preserve the emotions,
                atmosphere, and unspoken moments that words often fail to
                capture. When she is not experimenting with technology,
                exploring new ideas, or discovering something new, she is
                usually at a coffee shop, listening to music, traveling, or
                photographing the little moments around her.
              </p>

              <div style={contactBox}>
                <p style={contactText}>Email: sbeyazyi@gmail.com</p>

                <p style={contactText}>
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/selin-beyazyildirim-3144aa284/"
                    target="_blank"
                    rel="noreferrer"
                    style={linkStyle}
                  >
                    selin-beyazyildirim
                  </a>
                </p>
              </div>
            </section>
          )}
        </main>
      </div>

      {selectedImage && (
        <div style={lightbox} onClick={() => setSelectedImage(null)}>
          <button style={closeButton}>×</button>

          <img
            src={selectedImage}
            alt=""
            style={largeImage}
          />
        </div>
      )}
    </>
  );
}

const page = {
  minHeight: "100vh",
  width: "100%",
  background: "#000",
  color: "#fff",
  display: "flex",
  fontFamily: "Arial, Helvetica, sans-serif",
  overflowX: "hidden",
};

const sidebar = {
  width: "230px",
  height: "100vh",
  padding: "40px 30px",
  position: "fixed",
  left: 0,
  top: 0,
  background: "#000",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const logo = {
  fontSize: "28px",
  lineHeight: "0.9",
  margin: 0,
  fontWeight: "900",
  letterSpacing: "-1px",
  textTransform: "uppercase",
  color: "#ffffff",
};

const smallText = {
  fontSize: "14px",
  fontWeight: "700",
  letterSpacing: "2px",
  marginTop: "10px",
  color: "#ffffff",
};

const nav = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const navButton = {
  background: "none",
  border: "none",
  color: "#fff",
  textAlign: "left",
  fontSize: "15px",
  fontWeight: "700",
  cursor: "pointer",
  padding: 0,
};

const footer = {
  fontSize: "11px",
  fontWeight: "700",
  lineHeight: "1.2",
  color: "#ddd",
};

const main = {
  marginLeft: "230px",
  padding: "34px 20px",
  width: "calc(100vw - 230px)",
  background: "#000",
  minHeight: "100vh",
  overflowX: "hidden",
};

const homeGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "38px",
  width: "100%",
  maxWidth: "760px",
  margin: "0 auto",
};

const squarePhoto = {
  width: "100%",
  aspectRatio: "1 / 1",
  objectFit: "cover",
  display: "block",
  cursor: "pointer",
};

const tripPage = {
  maxWidth: "980px",
  margin: "0 auto",
  paddingBottom: "90px",
};

const tripTitle = {
  fontSize: "48px",
  color: "#fff",
  margin: "0 0 42px",
  textAlign: "center",
  fontFamily: '"Cormorant Garamond", serif',
  fontWeight: "700",
  fontStyle: "italic",
  letterSpacing: "0.5px",
};

const tripGallery = {
  columns: "2 360px",
  columnGap: "34px",
};

const tripPhoto = {
  width: "100%",
  display: "block",
  marginBottom: "34px",
  breakInside: "avoid",
  cursor: "pointer",
};

const lightbox = {
  position: "fixed",
  inset: 0,
  background: "rgba(0, 0, 0, 0.92)",
  zIndex: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px",
  cursor: "pointer",
};

const largeImage = {
  maxWidth: "90vw",
  maxHeight: "90vh",
  objectFit: "contain",
};

const closeButton = {
  position: "fixed",
  top: "24px",
  right: "32px",
  background: "none",
  border: "none",
  color: "#fff",
  fontSize: "42px",
  cursor: "pointer",
};

const label = {
  fontSize: "12px",
  letterSpacing: "3px",
  fontWeight: "800",
  color: "#aaa",
};

const aboutBox = {
  maxWidth: "760px",
  paddingTop: "80px",
  margin: "0 auto",
};

const aboutText = {
  fontFamily: "Georgia, serif",
  fontSize: "20px",
  lineHeight: "1.9",
  color: "#e8e8e8",
};

const contactBox = {
  marginTop: "42px",
};

const contactText = {
  marginTop: "16px",
  color: "#ffffff",
  fontWeight: "700",
  fontSize: "16px",
};

const linkStyle = {
  color: "#ffffff",
  textDecoration: "underline",
  textUnderlineOffset: "5px",
  fontWeight: "700",
};

export default App;