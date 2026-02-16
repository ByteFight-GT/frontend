'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllCompetitions } from "@/api/bytefight"; // You’ll need an endpoint for this
import { CompetitionDto } from "@/api/model";

type CompetitionDropdownProps = {
  currentCompetitionSlug: string;
};

export function CompetitionDropdown({ currentCompetitionSlug }: CompetitionDropdownProps) {
  const router = useRouter();
  const [competitions, setCompetitions] = useState<CompetitionDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCompetitions() {
      try {
        const data = await getAllCompetitions(); // API call
        setCompetitions(data);
      } catch (err) {
        setError("Failed to load competitions");
      } finally {
        setLoading(false);
      }
    }
    fetchCompetitions();
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const slug = event.target.value;
    if (slug !== currentCompetitionSlug) {
      router.push(`/compete/${slug}`);
    }
  };

  if (loading) return <div>Loading competitions...</div>;
  if (error) return <div>{error}</div>;

  return (
    <select
      value={currentCompetitionSlug}
      onChange={handleChange}
      className="px-2 py-1 border rounded"
    >
      {competitions.map((comp) => (
        <option key={comp.slug} value={comp.slug}>
          {comp.name}
        </option>
      ))}
    </select>
  );
}
