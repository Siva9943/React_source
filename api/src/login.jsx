import { GoogleLogin } from '@react-oauth/google';

function App() {
  return (
    <div>
      <h2>Login</h2>
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          console.log(credentialResponse);
          // Send `credentialResponse.credential` to backend to verify
        }}
        onError={() => {
          console.log('Login Failed');
        }}
      />
    </div>
  );
}

export default App;
