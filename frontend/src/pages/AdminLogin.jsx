import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';

export default function AdminLogin() {
  const navigate = useNavigate();
  return <LoginForm mode="login" portal="admin" onSuccess={(data) => { sessionStorage.setItem('hazard_session', JSON.stringify(data)); navigate('/admin/dashboard'); }} />;
}
