import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignUp from "../components/Fragments/FormSignUp";

function SignUp({ onSwitch }) {
  return (
    <AuthLayout>
      <div className="text-center mt-4 mb-2">
        <h1 className="text-2xl font-bold">Create an account</h1>
      </div>
      <FormSignUp onSwitch={onSwitch} />
    </AuthLayout>
  );
}

export default SignUp;