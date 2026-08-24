import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-extrabold text-ink">Η σελίδα δεν βρέθηκε</h1>
      <p className="mt-3 text-ink-soft">Η σελίδα που αναζητάτε δεν υπάρχει ή έχει μετακινηθεί.</p>
      <Link href="/" className="mt-6 font-semibold text-accent hover:underline">
        Επιστροφή στην αρχική
      </Link>
    </Container>
  );
}
