import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await register(form);
      navigate("/app", { replace: true });
    } catch (submitError) {
      setError(submitError.message || "Unable to register.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Create account"
      subtitle="Set up your personal TTS workspace so your uploads, recordings, and transcripts stay organized."
      footer={
        <>
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-cyan-200">
            Go to login
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <FormField
          label="Full name"
          name="name"
          value={form.name}
          onChange={updateField}
          autoComplete="name"
          placeholder="Your name"
        />
        <FormField
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={updateField}
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FormField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={updateField}
          autoComplete="new-password"
          placeholder="Minimum 6 characters"
        />
        {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        <PrimaryButton type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
