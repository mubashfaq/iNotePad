import { UserPlus, Mail, Lock, Eye, EyeOff, User, LogIn } from 'lucide-react'
import { useState, useContext } from 'react'
import { signUp } from '../../Context/NoteState'; // make sure this matches your export type
import { Link, useNavigate } from 'react-router-dom';
import AlertContext from '../../Context/AlertContext';

function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showAlert } = useContext(AlertContext);

  async function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
      showAlert("Please fill in all fields.", "danger");
      // alert('error');

      return;
    }
    if (password.length < 6) {
      showAlert("Password must be at least 6 characters.", "danger");
      return;
    }
    if (password !== confirmPassword) {
      showAlert("Passwords do not match.", "danger");
      return;
    }
    if (!agree) {
      showAlert("You must agree to the Terms of Service and Privacy Policy.", "info");
      return;
    }

    setLoading(true);
    try {
      let data = await signUp(name, email, password, confirmPassword);
      console.log("Signup successful:", data);
      showAlert("Account created successfully!", "success");
      navigate('/login');
    } catch (error) {
      console.error("Signup error:", error);
      showAlert("Signup failed. Please try again.", "danger");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card signup-card">
        <div className="auth-header">
          <div className="auth-icon-wrapper signup-icon">
            <UserPlus className="auth-icon" />
          </div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join us and start organizing your notes</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">Full Name</label>
            <div className="input-wrapper">
              <User className="input-icon" />
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" />
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="toggle-icon" /> : <Eye className="toggle-icon" />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                className="form-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="toggle-icon" /> : <Eye className="toggle-icon" />}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-wrapper">
              <input
                type="checkbox"
                className="checkbox"
                checked={agree}
                onChange={() => setAgree(!agree)}
              />
              <span className="checkbox-label">
                I agree to the{' '}
                <a href="/" className="terms-link">Terms of Service</a>
                {' '}and{' '}
                <a href="/" className="terms-link">Privacy Policy</a>
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Creating Account..." : (
              <>
                <UserPlus className="btn-icon" />
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="auth-divider">
          <span className="divider-text">or</span>
        </div>

        <div className="auth-footer">
          <p className="footer-text">
            Already have an account?{' '}
            <Link to="/login" className="footer-link">
              <LogIn className="footer-icon" />
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
