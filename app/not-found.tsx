import { Container } from "@/components/container";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-20">
      <span className="text-accent font-mono text-sm">404</span>
      <h1 className="mt-3 text-3xl sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="text-muted mt-3 max-w-md">
        The link may be broken or the page may have moved.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Back home</ButtonLink>
      </div>
    </Container>
  );
}
