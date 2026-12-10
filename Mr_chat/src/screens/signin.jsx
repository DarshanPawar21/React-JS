import { useState } from "react"
import { useSelector, useDispatch } from "react-redux";
import "./signup.css";
import { Sign_in } from "../slices/login_slices/login";
export const Signin = () => {

    const dispatch = useDispatch()
    const [sign_data, setsign_data] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    const { data, loading, error } = useSelector((state) => state.Sign_in)

    const handle_signin = async (e) => {
        e.preventDefault();
        const result = await dispatch(Sign_in(sign_data));
        if (Sign_in.fulfilled.match(result) && result.payload.status === true) {
            alert("Sign in successful!");
            setsign_data({email:"",password:""});
        }
    }
    return (<>
        <div className="signup-container">
            <div className="top-curve" />
            <div className="bottom-curve" />
            <div className="brand-logo" aria-label="MY chat">
                My <span>chat</span>
            </div>
            <div className="signup-content">
                <div className="header-group">
                    <div className="header-top">
                        <button type="button" className="back-btn" onClick="" aria-label="Go back">
                            &larr;
                        </button>
                    </div>
                    <h1>
                        Wellcome <br /> User
                    </h1>
                </div>
                <form className="signup-form" onSubmit={handle_signin}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={sign_data.email}
                        onChange={(e) => setsign_data({ ...sign_data, email: e.target.value })}
                        required
                    />
                    <div className="password-field">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            value={sign_data.password}
                            onChange={(e) => setsign_data({ ...sign_data, password: e.target.value })}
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
                    {/* {loading && <p>Creating account...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          {data?.success && <p style={{ color: "green" }}>Account created successfully!</p>} */}
                    <div className="forgot-password-container">
                        <a href="/forgot-password">Forgot Password ?</a>
                    </div>

                    {loading && <p>Signing in...</p>}
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    {data?.status === true && <p style={{ color: "green" }}>Signed in successfully!</p>}

                    <div className="signup-action-row">
                        <span>Sign Up</span>
                        <button type="submit" className="submit-arrow-btn" aria-label="Sign up">
                            &rarr;
                        </button>
                    </div>
                </form>

                <div className="signin-footer">
                    <a href="/signup">Sign Up</a>
                </div>
            </div>
        </div>
    </>)
};