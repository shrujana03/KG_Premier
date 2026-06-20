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
      <div className="container-custom max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Growing Team</h2>
        <p className="text-xl text-secondary-600 mb-6">
          We&apos;re always looking for talented individuals to join our team across our 77 locations.
          Explore our current opportunities and find your perfect role.
        </p>
        <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 mt-6 mx-auto"></div>
      </div>

      <OpeningsList jobs={jobs} />
    </section>
  );
}
