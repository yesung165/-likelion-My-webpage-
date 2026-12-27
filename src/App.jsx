import { useState } from "react";
import heroImg from "./assets/profile.jpg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="227" alt="Yesung Pyo" />
        </div>
        <div>
          <h1>"Yesung Pyo"</h1>
          <p>
            <code> "name": "Yesung Pyo" </code><br />
            <code> "age": 23,</code><br />
            <code> "gender": "male", </code><br />
            <code> "location": "South Korea" </code><br />
            <code> "major": "Computer Science" </code><br />
            <code> "year": 3 </code><br />
            <code> "RC": "Kuyper" </code><br />
            <code> "MBTI": "INTP" </code><br />
            <code> "email": "yesung165@gmail.com" </code>
            
          </p>
        </div>
        
      </section>


      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>About me</h2>
          <p>
            I'm an AI Computer Science major interested in all things tech. 
          </p>

          <h3>Interests</h3>
          <ul className="tags">
            <li>Machine learning and software development</li>
            <li>Game making</li>
            <li>Fitness and content creation</li>
            <li>PC hardware</li>
            <li>Basketball and Gym </li>
          </ul>

          <h3>Foods I like</h3>
          <ul className="tags">
            <li>Pizza</li>
            <li>Sushi</li>
            <li>Anything with meat</li>
          </ul>

          <h3>Foods I don't like</h3>
          <ul className="tags">
            <li>Anything too spicy</li>
          </ul>

          <h3>Goals for this break</h3>
          <p>Lose weight</p>
          <p>Build a side project all by myself</p>
          <p>Build good relationships with the people of LikeLion</p>

          <h3>My goal</h3>
          <p>
            To accumulate knowldge in service providing and front end back end development.
          </p>

          <h3>What I want to build</h3>
          <p>An online store page for local small-business brands</p>
          <p>A simple to-do app for university students</p>
          <p> Fitness tracking/gym coach app</p>
          <p> Indie Game Concepts </p>
          <p> Deskbuddy </p>
          
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with me!</h2>
          <p>My socials</p>
          <ul>
            <li>
              <a href="https://github.com/yesung165" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://discord.com/users/ballz09440" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/yes._.un/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#instagram-icon"></use>
                </svg>
                Instagram
              </a>
            </li>
            <li>
              <a href="https://open.spotify.com/user/5kscjge8oi1819bg1jm42ft42?si=4ebb4305d4384032" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#spotify-icon"></use>
                </svg>
                Spotify
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section id="spacer"></section>
    </>
  );
}

export default App;
