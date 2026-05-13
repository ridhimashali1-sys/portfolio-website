import axios from "axios";
import { useState } from "react";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/contact",
        formData
      );

      alert(response.data.message);

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {
      alert("Error sending message");
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "#f4f4f4",
        padding: "40px",
      }}
    >

      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          padding: "50px",
          backgroundColor: "black",
          color: "white",
          borderRadius: "10px",
        }}
      >
        <h1>Ridhima's Portfolio</h1>

        <p>Full Stack Web Developer</p>

        <button
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "white",
            color: "black",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          View Projects
        </button>
      </div>

      {/* About Section */}
      <div
        style={{
          marginTop: "40px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>About Me</h2>

        <p>
          I am learning Full Stack Web Development and
          building modern web applications using React,
          Node.js, Express, and MongoDB.
        </p>
      </div>

      {/* Skills Section */}
      <div
        style={{
          marginTop: "40px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Skills</h2>

        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Node.js</li>
          <li>MongoDB</li>
        </ul>
      </div>

      {/* Projects Section */}
      <div
        style={{
          marginTop: "40px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Projects</h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >

          <div
            style={{
              backgroundColor: "#e5e5e5",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <h3>Portfolio Website</h3>

            <p>
              Personal portfolio website created using React.js.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "#e5e5e5",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <h3>Weather App</h3>

            <p>
              Weather forecasting app using API integration.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "#e5e5e5",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <h3>To-Do App</h3>

            <p>
              Task management app with local storage support.
            </p>
          </div>

        </div>
      </div>

      {/* Contact Section */}
      <div
        style={{
          marginTop: "40px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Contact Me</h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        ></textarea>

        <button
          onClick={handleSubmit}
          style={{
            padding: "10px 20px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          padding: "20px",
          color: "gray",
        }}
      >
        © 2026 Ridhima | All Rights Reserved
      </div>

    </div>
  );
}

export default App;