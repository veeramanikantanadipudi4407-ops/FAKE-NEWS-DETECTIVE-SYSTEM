import React from "react";

// Dummy authentication function
export const authenticate = () => {
  // Change this to true/false to test
  return true;
};

const withAuthentication = (WrappedComponent) => {
  return function AuthComponent(props) {
    const isAuthenticated = authenticate();

    return (
      <WrappedComponent
        {...props}
        isAuthenticated={isAuthenticated}
      />
    );
  };
};

export default withAuthentication;