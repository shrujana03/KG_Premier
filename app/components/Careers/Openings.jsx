import OpeningsList from './OpeningsList';

async function getJobs() {
  try {
    const res = await fetch('https://kgpremier.bamboohr.com/careers/list', {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.result || []).map((r) => ({
      id: r.id,
      title: r.jobOpeningName.trim(),
      city: r.location?.city || '',
      state: r.location?.state || '',
      type: r.employmentStatusLabel || '',
      url: `https://kgpremier.bamboohr.com/careers/${r.id}`,
    }));
  } catch {
    return [];
  }
}

export default async function Openings() {
  const jobs = await getJobs();

  return (
    <section id="openings" className="py-20 bg-white">
      <OpeningsList jobs={jobs} />
    </section>
  );
}
