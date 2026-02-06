import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="font-heading text-6xl mb-4">404</h1>
      <p className="font-sans text-gray-600 mb-6">
        The page you are looking for does not exist.
      </p>

      <Link href="/">
        <Button>Back to Home</Button>
      </Link>
    </main>
  );
}
