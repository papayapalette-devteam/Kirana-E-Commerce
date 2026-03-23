import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, Clock, TrendingUp } from "lucide-react";
import { mockProducts } from "../../constants/mockData";
import { useLocalization } from "../../context/LocalizationContext";

const SearchBar = ({ isMobile = false, onClose, autoFocus = false }) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const navigate = useNavigate();
  const { formatCurrency } = useLocalization();

  const trendingSearches = ["Atta", "Rice", "Ghee", "Tea", "Dal"];

  useEffect(() => {
    const stored = localStorage.getItem("recentSearches");
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (query.length >= 2) {
      const filtered = mockProducts
        .filter(
          (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.brand.toLowerCase().includes(query.toLowerCase()) ||
            product.tags?.some((tag) =>
              tag.toLowerCase().includes(query.toLowerCase())
            )
        )
        .slice(0, 6);

      setSuggestions(filtered);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(query.length > 0 || document.activeElement === inputRef.current);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const saveRecentSearch = (term) => {
    const updated = [term, ...recentSearches.filter((s) => s !== term)].slice(
      0,
      5
    );
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const handleSearch = (searchTerm) => {
    if (searchTerm.trim()) {
      saveRecentSearch(searchTerm.trim());
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setIsOpen(false);
      setQuery("");
      if (onClose) onClose();
    }
  };

  const handleProductClick = (product) => {
    saveRecentSearch(product.name);
    navigate(`/product/${product.slug}`);
    setIsOpen(false);
    setQuery("");
    if (onClose) onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch(query);
    }
    if (e.key === "Escape") {
      setIsOpen(false);
      if (inputRef.current) inputRef.current.blur();
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

        <input
          ref={inputRef}
          type="text"
          placeholder="Search for groceries, fruits, vegetables..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          className="w-full pl-12 pr-10 py-3 bg-muted border-0 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />

        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden max-h-[70vh] overflow-y-auto">
          {suggestions.length > 0 && (
            <div className="p-2">
              <p className="text-xs text-muted-foreground px-3 py-2 font-medium">
                Products
              </p>

              {suggestions.map((product) => (
                <button
                  key={product._id}
                  onClick={() => handleProductClick(product)}
                  className="w-full flex items-center gap-3 p-2 hover:bg-muted rounded-lg transition-colors text-left"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {product.brand} • {formatCurrency(product.price)}
                    </p>
                  </div>
                </button>
              ))}

              <button
                onClick={() => handleSearch(query)}
                className="w-full p-3 text-sm text-primary font-medium hover:bg-primary/5 rounded-lg transition-colors"
              >
                See all results for "{query}"
              </button>
            </div>
          )}

          {!query && (
            <div className="p-2">
              {recentSearches.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center justify-between px-3 py-2">
                    <p className="text-xs text-muted-foreground font-medium">
                      Recent Searches
                    </p>

                    <button
                      onClick={clearRecentSearches}
                      className="text-xs text-primary hover:underline"
                    >
                      Clear
                    </button>
                  </div>

                  {recentSearches.map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(term)}
                      className="w-full flex items-center gap-3 p-2 hover:bg-muted rounded-lg transition-colors text-left"
                    >
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{term}</span>
                    </button>
                  ))}
                </div>
              )}

              <div>
                <p className="text-xs text-muted-foreground px-3 py-2 font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Trending
                </p>

                <div className="flex flex-wrap gap-2 px-3 py-2">
                  {trendingSearches.map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(term)}
                      className="px-3 py-1.5 bg-muted text-sm text-foreground rounded-full hover:bg-muted/80 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {query.length >= 2 && suggestions.length === 0 && (
            <div className="p-6 text-center">
              <p className="text-muted-foreground">
                No products found for "{query}"
              </p>

              <button
                onClick={() => handleSearch(query)}
                className="mt-2 text-sm text-primary hover:underline"
              >
                Search anyway
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;