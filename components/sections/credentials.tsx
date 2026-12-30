import { certifications } from "@/data/certifications";
import { CertificationCard } from "@/components/shared/certification-card";

export function Credentials() {
  return (
    <section id="certifications" tabIndex={-1} className="wrap section">
      <h2 className="title mb-8 md:mb-10" data-reveal>
        Certifications
      </h2>
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((item) => (
          <CertificationCard key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
