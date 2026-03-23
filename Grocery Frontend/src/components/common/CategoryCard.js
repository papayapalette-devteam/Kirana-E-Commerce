import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col items-center gap-3 p-3"
    >
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-accent overflow-hidden shadow-card group-hover:shadow-elevated transition-all duration-300 group-hover:scale-105">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
        />
      </div>
      <span className="text-xs sm:text-sm font-medium text-foreground text-center leading-tight max-w-[80px] sm:max-w-[100px]">
        {category.name}
      </span>
    </Link>
  );
};

export default CategoryCard;