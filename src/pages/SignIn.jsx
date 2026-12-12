import React from 'react'
import AuthLayout from '../components/Layouts/AuthLayout'
import FormSignIn from '../components/Fragments/FormSignIn'

function SignIn({ onSwitch }) {
  return (
    <AuthLayout>
      <FormSignIn onSwitch={onSwitch} />
    </AuthLayout>
  );
}

export default SignIn
