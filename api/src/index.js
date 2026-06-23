// index.js
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <GoogleOAuthProvider clientId="693837828870-iulrs5n0rd9g0m4o399me54apltfjhtv.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);
