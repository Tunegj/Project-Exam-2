import RegisterForm from "@/components/auth/RegisterForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | Holidaze",
};

/** Register page. */
export default function RegisterPage() {
  return (
    <section className="mx-auto w-full max-w-md py-12">
      <h1 className="mb-6 text-4xl">Create an account</h1>
      <RegisterForm />
    </section>
  );
}
