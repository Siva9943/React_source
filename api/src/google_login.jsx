import { useEffect } from 'react';

const GoogleLoginButton = () => {
  useEffect(() => {
    /* global google */
    if (window.google) {
      google.accounts.id.initialize({
        client_id: '693837828870-iulrs5n0rd9g0m4o399me54apltfjhtv.apps.googleusercontent.com', // Replace with your client ID
        callback: handleCallbackResponse,
      });

      google.accounts.id.renderButton(
        document.getElementById("google-login-btn"),
        { theme: "outline", size: "large" }
      );

      google.accounts.id.prompt(); // Optional
    }
  }, []);

  const handleCallbackResponse = (response) => {
    console.log("Encoded JWT ID token: " + response.credential);
    // Decode JWT or send to backend for verification
  };

  return <div id="google-login-btn"></div>;
};

export default GoogleLoginButton;
