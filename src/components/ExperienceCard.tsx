import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import type { Experience } from "@/data/experiences";

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  const navigate = useNavigate();

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={experience.image_url}
          alt={experience.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x300?text=Experience";
          }}
        />
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{experience.name}</h3>
            {experience.location && (
              <Badge variant="secondary" className="mt-1">
                {experience.location}
              </Badge>
            )}
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {experience.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-sm text-muted-foreground">From </span>
            <span className="text-xl font-bold">₹{experience.price}</span>
          </div>
          <Button onClick={() => navigate(`/experience/${experience.id}`)}>
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
