import { Category } from "../types/categories";
import { playSound } from "@/lib/audio";
import type { MouseEvent } from "react";

interface CategoryCardProps {
  category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  const isActive = category.status === "active";


  const handleButtonClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (!isActive) return;
    if (category.id === 1) {
      playSound("click", { volume: 1, interrupt: true });
    }
    if (category.link) {
      window.open(category.link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className={`
        relative max-w-[340px] h-[430px] w-full mx-auto
        bg-white rounded-2xl
        border border-gray-200 shadow-lg
        transition-all duration-300 ease-in-out
        group overflow-hidden
        ${
          isActive
            ? "hover:border-purple-400 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
            : "opacity-80"
        }
      `}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-blue-600/10 rounded-2xl" />

      {/* Shimmer effect for active cards */}
      {isActive && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-2xl" />
        </div>
      )}

      {/* Image container */}
      <div className="relative h-64 overflow-hidden rounded-t-2xl">
        <img
          src={category.image}
          alt={category.titleAr}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 h-[166px] flex flex-col justify-between">
        {/* Title */}
        <div className="mb-6">
          <h3 className="font-cairo text-xl font-semibold text-right leading-relaxed text-purple-900">
            {category.titleAr}
          </h3>
        </div>

        {/* Action button */}
        <button
          className={`
            w-full py-2.5 px-4 rounded-lg font-semibold text-sm
            transition-all duration-300 border-2 shadow-md
            transform hover:scale-105 mb-6 min-h-[44px]
            ${
              isActive
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-400 hover:from-purple-700 hover:to-blue-700 hover:shadow-xl hover:shadow-purple-500/40"
                : "bg-gray-100 text-gray-600 border-gray-300 cursor-not-allowed shadow-sm"
            }
          `}
          disabled={!isActive}
          onClick={handleButtonClick}
        >
          {category.actionTextAr}
        </button>
      </div>

      {/* Status indicator for active cards */}
      {isActive && (
        <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          متاح
        </div>
      )}
    </div>
  );
};

export default CategoryCard;
