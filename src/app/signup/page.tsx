import AuthForm from "@/components/auth-form";

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center">
      <AuthForm mode="signup" />
    </div>
  );
}
