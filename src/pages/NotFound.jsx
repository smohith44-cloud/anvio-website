import { PageMeta } from '../components/layout/PageMeta';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="band-base hero-inner-pad flex min-h-[75vh] items-center pb-[56px] sm:pb-[72px] lg:pb-[88px]">
      <PageMeta title="404 — Page Not Found" description="The requested page could not be found." />
      <Container className="space-y-6">
        <SectionLabel number="404" label="PAGE NOT FOUND" />
        <h1 className="max-w-[18ch]">This route does not exist.</h1>
        <p className="max-w-[62ch] text-[var(--text-secondary)]">
          The page you are looking for may have moved or is not available.
        </p>
        <Button to="/" variant="primary">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Button>
      </Container>
    </section>
  );
}
