import { MapPin } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <MapPin className="h-8 w-8 fill-foreground text-foreground" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-bold">highway</span>
        <span className="text-lg font-bold">delite</span>
      </div>
    </div>
  );
};

export default Logo;
