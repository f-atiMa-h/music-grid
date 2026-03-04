import React from "react";
import { useState } from "react";
import "./App.css";

export default function musicGrid() {

  const [toggleOn, setToggleOn] = useState(false);

  function setToggle (){
    setToggleOn(prev => !prev)
  }

  return (

    <div className="page">
      {/* GRID */}
      <div className="grid">
        {/* CARD ONE */}
        <article className="card card-featured">
          <div className="card-artwork">
            <img
              className="card-img"
              src="https://images.unsplash.com/photo-1771250557627-a8e34fa45a14?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0"
              alt="Person walks down a dimly lit alley at night"
            />
            <span className="card__badge badge--hot">🔥 Hot</span>
          </div>
          <div className="card--body">
            <div>
              <div className="card-title">Midnight Dreams</div>
              <div className="card-artist">
                The Midnight · Betty Groff
              </div>

              <p
                className="featured-desc"
                style={{ marginTop: "12px" }}
              >
                Chill, nostalgic R n B with velvet vocals.
                The kind of track perfect for night drives.
              </p>
            </div>

            <div className="card-footer">
              <span className="card-genre">R n B</span>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  5:47
                </span>

                <button className={`btn-like $toggleOn ? "btn-like--liked" : ""`} 
                onClick = {setToggle}>
                  {toggleOn ? "♥" : "♡"}</button>
              </div>
            </div>
          </div>
        </article>

        {/* CARD TWO */}
        <article className="card">
          <div className="card-artwork">
            <img
              className="card-img"
              src="https://images.unsplash.com/photo-1770701195265-8af0dc148446?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D"
              alt="A golden, textured human bust with a distorted face"
            />
            <span className="card__badge badge--new">New</span>
          </div>
          <div className="card--body">
            <div className="cardTop-row">
              <div className="card-title">Gold Dust</div>
              <span className="card-duration">3:02</span>
            </div>
            <div className="card-artist">LSP</div>
            <div className="card-footer">
              <span className="card-genre">Electronic</span>
              <button className={`btn-like $toggleOn ? "btn-like--liked" : ""`} 
                onClick = {setToggle}>
                  {toggleOn ? "♥" : "♡"}</button>
            </div>
          </div>
        </article>

        {/* CARD THREE */}
        <article className="card">
          <div className="card-artwork">
            <img
              className="card-img"
              src="https://plus.unsplash.com/premium_photo-1719934921343-b89f54604cab?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDV8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D"
              alt="A forest filled with lots of blue flowers"
            />
            <span className="card__badge badge--new">New</span>
          </div>
          <div className="card--body">
            <div className="cardTop-row">
              <div className="card-title">walking through</div>
              <span className="card-duration">3:48</span>
            </div>
            <div className="card-artist">Rose Ade</div>
            <div className="card-footer">
              <span className="card-genre">Indie/Folk</span>
              <button className={`btn-like $toggleOn ? "btn-like--liked" : ""`} 
                onClick = {setToggle}>
                  {toggleOn ? "♥" : "♡"}</button>
            </div>
          </div>
        </article>

        {/* CARD FOUR */}
        <article className="card card-featured">
          <div className="card-artwork">
            <img
              className="card-img"
              src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YWZyaWNhfGVufDB8fDB8fHww"
              alt="brown tree on surrounded by brown grass during golden hour"
            />


            <span className="card__badge badge--hot">🔥 Hot</span>
          </div>

          <div className="card--body">
            <div>
              <div className="card-title">Some Day</div>
              <div className="card-artist">
                SEYI
              </div>
              <p
                className="featured-desc"
                style={{ marginTop: "12px" }}
              >
                A mix of beautiful and soulful melodies from the talking drum and piano.
              </p>
            </div>
            <div className="card-footer">
              <span className="card-genre">Afrobeat</span>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  5:47
                </span>
                <button className={`btn-like $toggleOn ? "btn-like--liked" : ""`} 
                onClick = {setToggle}>
                  {toggleOn ? "♥" : "♡"}</button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

