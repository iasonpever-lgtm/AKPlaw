import Link from "next/link";
import Container from "@/components/Container";

export default function NotFoundEn() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-extrabold text-ink">Page not found</h1>
      <p className="mt-3 text-ink-soft">The page you are looking for does not exist or has moved.</p>
      <Link href="/en" className="mt-6 font-semibold text-accent hover:underline">
        Back to homepage
      </Link>
    </Container>
  );
}
