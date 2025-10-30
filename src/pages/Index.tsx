import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ExperienceCard from "@/components/ExperienceCard";
import { fetchExperiences, Experience } from "@/data/experiences";

const Index = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";
  const [filteredExperiences, setFilteredExperiences] = useState<Experience[]>([]);
  const [allExperiences, setAllExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch experiences on component mount
  useEffect(() => {
    const loadExperiences = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchExperiences();
        setAllExperiences(data);
      } catch (err) {
        setError("Failed to load experiences. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadExperiences();
  }, []);

  // Filter experiences based on search query
  useEffect(() => {
    if (searchQuery) {
      const filtered = allExperiences.filter(
        (exp) =>
          (exp.name?.toLowerCase().includes(searchQuery) || false) ||
          (exp.location?.toLowerCase().includes(searchQuery) || false) ||
          (exp.description?.toLowerCase().includes(searchQuery) || false)
      );
      setFilteredExperiences(filtered);
    } else {
      setFilteredExperiences(allExperiences);
    }
  }, [searchQuery, allExperiences]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {searchQuery && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Search results for "{searchQuery}"
            </h2>
            <p className="text-muted-foreground mt-1">
              {filteredExperiences.length} experiences found
            </p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredExperiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
              ))}
            </div>
            {filteredExperiences.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">
                  No experiences found matching your search
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
