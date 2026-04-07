import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import { useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login({ setUser }) {
  const navigate = useNavigate()

  const handleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential)
    setUser(decoded)
    navigate('/')
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <span className="login-card__icon">🛍️</span>
        <h1 className="login-card__title">Welcome Back</h1>
        <p className="login-card__subtitle">Sign in to access your cart and orders</p>
        <div className="login-card__google">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => alert('Login failed')}
            theme="filled_black"
            shape="pill"
            size="large"
          />
        </div>
      </div>
    </main>
  )
}