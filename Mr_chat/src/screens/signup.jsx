import React, { useState } from "react";
import "./signup.css";
import { useDispatch, useSelector } from "react-redux";
import { Register } from "../slices/login_slices/login";


const SignUp = () => {

  const dispatch = useDispatch();

  const [formData, setformData] = useState({});
  const [confirm_password,setconfirm_password] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handlegender = (gen) => {
    setformData({ ...formData, gender: gen })
  }

  const refresh = () => {
    setformData({});
    setconfirm_password("");
  }

  const { data, error, loading } = useSelector((state) => state.Regiter_slice);
  const handle_submit = (e) => {
    e.preventDefault();
    alert(confirm_password);
    if(formData.password == confirm_password){
      dispatch(Register(formData));
      alert("Account created successfully! Please check your email for verification.");
    }else{
      alert("The Cornfirm password is not match !");
    }
    setformData({});
  }

  const genders = ["Male", "Female"];

  return (
    <div className="signup-container">
      <div className="top-curve" />
      <div className="bottom-curve" />
      <div className="brand-logo" aria-label="MY chat">
        My <span>chat</span>
      </div>

      <div className="signup-content">
        <div className="header-group">
          <div className="header-top">
            <button type="button" className="back-btn" onClick={refresh} aria-label="Go back">
              &larr;
            </button>
          </div>
          <h1>
            Create <br /> Account
          </h1>
        </div>

        <form className="signup-form" onSubmit={handle_submit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username || ""}
            onChange={(e) => setformData({ ...formData, username: e.target.value })}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email || ""}
            onChange={(e) => setformData({ ...formData, email: e.target.value })}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone || ""}
            onChange={(e) => setformData({ ...formData, phone: e.target.value })}
            required
          />

          <div className="gender-section">
            <label className="field-label">Gender</label>
            <div className="gender-toggle">
              {genders.map((gender) => (
                <button
                  key={gender}
                  type="button"
                  className={`gender-btn ${formData.gender === gender ? "active" : ""}`}
                  onClick={() => handlegender(gender)}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setformData({ ...formData, password: e.target.value })}
              required
            />
            <button
              type="button"
              className="password-visibility-btn"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              <svg viewBox="0 0 640 640" aria-hidden="true">
                <path d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z" />
                {!showPassword && <path className="eye-slash" d="M96 96L544 544" />}
              </svg>
            </button>
          </div>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Confirm Password"
              value={confirm_password}
              onChange={(e) =>setconfirm_password(e.target.value)}
              required
            />
            <button
              type="button"
              className="password-visibility-btn"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              <svg viewBox="0 0 640 640" aria-hidden="true">
                <path d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z" />
                {!showPassword && <path className="eye-slash" d="M96 96L544 544" />}
              </svg>
            </button>
          </div>


          {loading && <p>Creating account...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          {data?.success && <p style={{ color: "green" }}>Account created successfully!</p>}
          <div className="forgot-password-container">
            <a href="/forgot-password">Forgot Password ?</a>
          </div>

          <div className="signup-action-row">
            <span>Sign Up</span>
            <button type="submit" className="submit-arrow-btn" aria-label="Sign up">
              &rarr;
            </button>
          </div>
        </form>

        <div className="signin-footer">
          <a href="/">Sign In</a>
        </div>
      </div>
    </div>
  );
};

export default SignUp;