import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

export const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [step, setStep] = useState("email");
    const otpInputs = useRef([]);

    const handleEmailSubmit = (event) => {
        event.preventDefault();
        setStep("otp");
        setOtp(["", "", "", ""]);
    };

    const handleOtpChange = (index, value) => {
        const digit = value.replace(/\D/g, "").slice(-1);
        setOtp((currentOtp) => {
            const nextOtp = [...currentOtp];
            nextOtp[index] = digit;
            return nextOtp;
        });

        if (digit && index < otpInputs.current.length - 1) {
            otpInputs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index, event) => {
        if (event.key === "Backspace" && !otp[index] && index > 0) {
            otpInputs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (event) => {
        const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
        if (!digits) return;

        event.preventDefault();
        setOtp([...digits, "", "", "", ""].slice(0, 4));
        otpInputs.current[Math.min(digits.length, 4) - 1]?.focus();
    };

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
                        <button
                            type="button"
                            className="back-btn"
                            onClick={() => step === "otp" ? setStep("email") : navigate("/")}
                            // aria-label={step === "otp" ? "Back to email" : "Back to sign in"}
                        >
                            &larr;
                        </button>
                    </div>
                    <h1>
                        Forgot <br /> Password?
                    </h1>
                    <p className="forgot-password-description">
                        {step === "email"
                            ? "Enter your email address to verify your account."
                            : `Enter the 4-digit OTP for ${email}.`}
                    </p>
                </div>

                {step === "email" ? (
                    <form className="signup-form forgot-password-form" onSubmit={handleEmailSubmit}>
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            required
                        />
                        <button type="submit" className="forgot-verify-btn">
                            Verify
                        </button>
                    </form>
                ) : (
                    <form className="signup-form forgot-password-form" onSubmit={(event) => event.preventDefault()}>
                        <div className="otp-inputs" role="group" aria-label="4-digit OTP">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(element) => { otpInputs.current[index] = element; }}
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete={index === 0 ? "one-time-code" : "off"}
                                    aria-label={`OTP digit ${index + 1}`}
                                    maxLength={1}
                                    value={digit}
                                    onChange={(event) => handleOtpChange(index, event.target.value)}
                                    onKeyDown={(event) => handleOtpKeyDown(index, event)}
                                    onPaste={handleOtpPaste}
                                />
                            ))}
                        </div>
                        <button type="submit" className="forgot-verify-btn" disabled={otp.some((digit) => !digit)}>
                            Verify OTP
                        </button>
                    </form>
                )}

                <div className="signin-footer">
                    <a href="/">Sign In</a>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;