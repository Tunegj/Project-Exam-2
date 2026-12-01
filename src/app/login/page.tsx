import type { Metadata } from "next";
import LoginForm from "../../components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in | Holidaze",
};

/** Login page. Shows a succecss message when coming from registration. */
export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { registered } = await searchParams;

  return (
    <section className="mx-auto w-full max-w-md py-12">
      <h1 className="mb-6 text-4xl">Log in</h1>
      {registered === "true" && (
        <p
          role="status"
          className="bg-sage/10 text-navy border-sage mb-6 rounded-lg border px-4 py-3"
        >
          Account created! You can now log in.
        </p>
      )}
      <LoginForm />
    </section>
  );
}
