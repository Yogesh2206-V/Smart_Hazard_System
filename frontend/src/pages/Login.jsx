import {useNavigate} from 'react-router-dom';
import LoginForm from '../components/LoginForm';
export default function Login(){const navigate=useNavigate();return <LoginForm mode="login" portal="user" onSuccess={data=>{sessionStorage.setItem('hazard_session',JSON.stringify(data));navigate('/citizen/dashboard')}}/>}
