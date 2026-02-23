import { useState } from "react";
import { useAuth } from "../hooks/use.api";
import { QRCodeCanvas } from "qrcode.react";
import "./Home.scss";

const Home = () => {
  const [inputUrl, setInputUrl] = useState("");

  const { handleCreateShortUrl, loading, url } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    await handleCreateShortUrl({ originalUrl: inputUrl });
    setInputUrl("");
  };

  const shortLink = url
    ? `http://localhost:3000/url/${url}`
    : "";

  return (
    <div className="home-container">
      <div className="card">
        <h1 className="title">URL Shortener</h1>
        <p className="subtitle">
          Shorten your long URLs and generate QR codes instantly
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Enter your long URL..."
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </form>

        {/* RESULT */}
        {url && (
          <div className="result">
            <p>Short URL:</p>

            <div className="short-link-box">
              <a
                href={shortLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {shortLink}
              </a>

              <button
                className="copy-btn"
                onClick={() => {
                  navigator.clipboard.writeText(shortLink);
                  alert("Copied to clipboard!");
                }}
              >
                Copy
              </button>
            </div>

            {/* QR CODE */}
            <div style={{ marginTop: "20px" }}>
              <QRCodeCanvas value={shortLink} size={200} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
