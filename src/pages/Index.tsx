import AnimatedLogo from "../components/AnimatedLogo";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../types/categories";
import { useEffect } from "react";
import { preloadSounds } from "@/lib/audio";

const Index = () => {
  useEffect(() => {
    preloadSounds(["click"]);
  }, []);

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header Section */}
        <header className="pt-16">
          <div className="container mx-auto px-4">
            <AnimatedLogo />
          </div>
        </header>

        {/* Categories Section */}
        <main className="pb-16">
          <div className="container mx-auto px-4">
            {/* Section Title */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-cairo">
                اكتشف عالم التسوق الرقمي
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                انضم إلى رحلة استكشاف فضاء التجارة الإلكترونية مع NEOMART - حيث
                التكنولوجيا تلتقي بالأناقة
              </p>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>

            {/* Stats Section */}
            <div className="mt-20 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="text-3xl font-bold text-gray-800 mb-2">
                    10
                  </div>
                  <div className="text-gray-600">فئات المنتجات</div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="text-3xl font-bold text-gray-800 mb-2">1</div>
                  <div className="text-gray-600">متجر متاح حالياً</div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="text-3xl font-bold text-gray-800 mb-2">9</div>
                  <div className="text-gray-600">متاجر قادمة قريباً</div>
                </div>
              </div>
            </div>

            {/* Coming Soon Notice */}
            <div className="mt-16 text-center">
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-200 max-w-2xl mx-auto">
                <div className="flex items-center justify-center mb-4">
                  <div className="animate-twinkle text-4xl">⭐</div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 font-cairo">
                  المزيد قادم قريباً
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  نحن نعمل بجهد لإطلاق المزيد من المتاجر والفئات. ترقبوا إضافة
                  ملابس، أحذية، أجهزة منزلية، عطور، مستحضرات تجميل والمزيد!
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-8 border-t border-gray-200">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-600">
              © 2025 NEOMART. جميع الحقوق محفوظة.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
