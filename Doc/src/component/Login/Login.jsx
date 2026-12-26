
import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaHeartbeat, FaLock, FaShieldAlt } from "react-icons/fa";
import API from "../../api/axiosConfig";
import doctorImage from "../../assets/doc1.jpg";
import "./Login.css";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // const addlogin = async (event) => {
  //   event.preventDefault();

  //   const form = event.currentTarget;

  //   setValidated(true);

  //   if (!form.checkValidity() || !name.trim() || !password.trim()) {
  //     event.stopPropagation();
  //     return;
  //   }

  //   const body = {
  //     name: name.trim(),
  //     password
  //   };

  //   try {
  //     // const result = await axios.post("http://localhost:5000/api/addLogin/login",body);
  //     const result = await API.post("/api/addLogin/login", body);

  //     localStorage.setItem("token", result.data.token);

  //     if (result.data.user.role === "user") {
  //       localStorage.setItem("user", result.data.user._id);
  //       navigate("/doctorpage");
  //     } else if (result.data.user.role === "doctor") {
  //       localStorage.setItem("doctor", result.data.doctor._id);
  //       navigate("/docdashboard");
  //     } else if (result.data.user.role === "admin") {
  //       localStorage.setItem("admin", result.data.user._id);
  //       navigate("/admindashboard");
  //     } else if (result.data.user.role === "staff") {
  //       localStorage.setItem("staff", result.data.user._id);
  //       navigate("/staffdashboard");
  //     } else if (result.data.user.role === "lab") {
  //       if (result.data.lab?._id) {
  //         localStorage.setItem("lab", result.data.lab._id);
  //       } else {
  //         localStorage.setItem("lab", result.data.user._id);
  //       }

  //       navigate("/labdashboard");
  //     }
  //   } catch (err) {
  //     console.log("Login failed:", err);
  //     alert("Invalid username or password. Please try again.");
  //   }
  // };
const addlogin = async (event) => {
  event.preventDefault();

  const form = event.currentTarget;

  setValidated(true);

  if (!form.checkValidity() || !name.trim() || !password.trim()) {
    event.stopPropagation();
    return;
  }

  const body = {
    name: name.trim(),
    password
  };

  try {
    setLoading(true);

    const result = await API.post("/api/addLogin/login", body);

    localStorage.setItem("token", result.data.token);

    if (result.data.user.role === "user") {
      localStorage.setItem("user", result.data.user._id);
      navigate("/doctorpage");
    } else if (result.data.user.role === "doctor") {
      localStorage.setItem("doctor", result.data.doctor._id);
      navigate("/docdashboard");
    } else if (result.data.user.role === "admin") {
      localStorage.setItem("admin", result.data.user._id);
      navigate("/admindashboard");
    } else if (result.data.user.role === "staff") {
      localStorage.setItem("staff", result.data.user._id);
      navigate("/staffdashboard");
    } else if (result.data.user.role === "lab") {
      localStorage.setItem(
        "lab",
        result.data.lab?._id || result.data.user._id
      );
      navigate("/labdashboard");
    }

  } catch (err) {
    console.log("Login failed:", err);

    if (err.code === "ECONNABORTED") {
      alert("Server is taking too long. Please try again.");
    } else if (!err.response) {
      alert("Unable to connect to server. Please try again.");
    } else {
      alert(err.response.data.message || "Invalid username or password.");
    }

  } finally {
    setLoading(false);
  }
};
  return (
    <main className="login-page">
      <header className="login-header">
        <Link to="/" className="login-brand">
          <span className="login-brand-icon"><FaHeartbeat /></span>
          <span>Health<span>Care</span></span>
        </Link>
        <Link to="/" className="login-back-link"><FaArrowLeft /> Back to home</Link>
      </header>

      <section className="login-content">
        <div className="login-promo">
          <img src={doctorImage} alt="" className="login-promo-image" />
          <div className="login-promo-overlay" />
          <div className="login-promo-copy">
            <span className="login-promo-kicker"><FaShieldAlt /> Your care, connected</span>
            <h1>Welcome back.</h1>
            <p>Sign in to manage appointments, lab tests, medicines, and equipment rentals in one place.</p>
            <div className="login-promo-foot">
              <span><FaLock /></span>
              Your healthcare journey, all in one place
            </div>
          </div>
        </div>

        <div className="login-form-panel">
          <div className="login-form-heading">
            <span className="login-mobile-icon"><FaHeartbeat /></span>
            <span className="login-welcome-label">WELCOME BACK</span>
            <h2>Sign in to HealthCare</h2>
            <p>Enter your account details to continue.</p>
          </div>

          <Form noValidate validated={validated} onSubmit={addlogin} className="login-form">
            <Form.Group className="mb-4">
              <Form.Label>Username / Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your Gmail address"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
                isValid={
                  name.trim() !== "" &&
                  /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(name.trim())
                }
                isInvalid={
                  name.trim() !== "" &&
                  !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(name.trim())
                }
              />
              <Form.Control.Feedback type="valid">
                Valid Gmail address.
              </Form.Control.Feedback>
              <Form.Control.Feedback type="invalid">
                Please enter a valid Gmail address.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                isInvalid={validated && !password.trim()}
              />
              <Form.Control.Feedback type="invalid">
                Please enter your password.
              </Form.Control.Feedback>
            </Form.Group>

           <Button
            className="login-submit-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Connecting to server..." : "Sign in"}
            {!loading && <FaArrowRight />}
          </Button>

            <p className="login-register-prompt">
              New to HealthCare? <Link to="/userregister">Create an account</Link>
            </p>
          </Form>
          <div className="login-secure-note"><FaLock /> Secure sign in to your healthcare account</div>
        </div>
      </section>
    </main>
  );
}

export default Login;
