import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Header = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex items-center justify-between gap-4 py-4 px-4">
        <div 
          className="cursor-pointer" 
          onClick={() => {
            setSearchQuery("");
            navigate("/");
          }}
        >
          <Logo />
        </div>
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <Input
            type="text"
            placeholder="Search experiences"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button onClick={handleSearch}>Search</Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
