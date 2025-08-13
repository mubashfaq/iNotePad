import { LogIn, Mail, Lock, Eye, EyeOff, UserPlus } from 'lucide-react'
import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import NoteContext from '../../Context/NoteContext';
import AlertContext from '../../Context/AlertContext';

function LoginPage() {
  const { login } = useContext(NoteContext);
  const { showAlert } = useContext(AlertContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      showAlert("Please fill in both email and password.","danger");
      return;
    }

    setLoading(true);
    try {
      let data = await login(email, password);
      if (data.success) {
        showAlert("Login successful!","success");
        navigate("/"); // redirect to NoteList page
      } else {
        showAlert( "Invalid credentials.","warning");
      }
    } catch (error) {
      console.error(error);
      showAlert("Something went wrong. Please try again.","danger");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon-wrapper">
            <LogIn className="auth-icon" />
          </div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account to continue</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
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

          <div className="form-options">
            <label className="checkbox-wrapper">
              <input type="checkbox" className="checkbox" />
              <span className="checkbox-label">Remember me</span>
            </label>
            <a href="/" className="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Signing In..." : (
              <>
                <LogIn className="btn-icon" />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="auth-divider">
          <span className="divider-text">or</span>
        </div>

        <div className="auth-footer">
          <p className="footer-text">
            Don't have an account?{' '}
            <Link to="/signUp" className="footer-link">
              <UserPlus className="footer-icon" />
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage;
