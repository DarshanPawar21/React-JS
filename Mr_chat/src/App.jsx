import { Signin } from './screens/signin';
import SignUp from './screens/signup';
import ForgotPassword from './screens/forgrt_password';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/signup' element={<SignUp />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/' element={<Signin />} />
      </Routes>
    </BrowserRouter>
  );
}

