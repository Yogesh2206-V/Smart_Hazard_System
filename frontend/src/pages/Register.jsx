import {useNavigate} from 'react-router-dom';
import LoginForm from '../components/LoginForm';
export default function Register(){const navigate=useNavigate();return <LoginForm mode="register" onSuccess={data=>{sessionStorage.setItem('hazard_session',JSON.stringify(data));navigate('/citizen/dashboard')}}/>}
