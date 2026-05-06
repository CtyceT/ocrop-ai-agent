import { useState } from "react";
import { motion } from "motion/react";
import { Wifi, Cpu, Camera, Bug, Bot, Droplets, ThermometerSun, Microscope, Leaf, Shield, Users } from "lucide-react";

interface Equipment {
  id: string;
  name: string;
  icon: any;
  image: string;
  description: string;
  pricePerMonth: number;
  available: boolean;
  organicBenefit: string;
  category: "sensor" | "edge_ai" | "service";
  groupDiscount?: {
    current: number;
    needed: number;
    savings: string;
  };
}

const equipmentList: Equipment[] = [
  {
    id: "1",
    name: "Smart Soil Moisture & Nutrient Node",
    icon: Wifi,
    image: "https://images.unsplash.com/photo-1738598665806-7ecc32c3594c?w=800&q=80",
    description: "Real-time NPK (Nitrogen, Phosphorus, Potassium) and moisture tracking.",
    pricePerMonth: 45,
    available: true,
    organicBenefit: "Prevents over-fertilization and maintains optimal soil microbiome.",
    category: "sensor",
  },
  {
    id: "2",
    name: "Micro-Climate Weather Station",
    icon: ThermometerSun,
    image: "https://images.unsplash.com/photo-1562184552-997c461abbe6?w=800&q=80",
    description: "Monitors wind, humidity, temperature, and solar radiation locally.",
    pricePerMonth: 60,
    available: true,
    organicBenefit: "Crucial for predicting fungal diseases without using chemical fungicides.",
    category: "sensor",
    // 加上橘色框框的團購進度
    groupDiscount: {
      current: 3,
      needed: 5,
      savings: "Free Village-wide Weather API integration",
    },
  },
  {
    id: "3",
    name: "Raspberry Pi Local Edge Hub",
    icon: Cpu,
    image: "https://www.raspberrypi.com/app/uploads/2025/01/16-GB-Hero-1024x683.jpg",
    description: "Local data processing node. Works completely offline during internet outages.",
    pricePerMonth: 30,
    available: true,
    organicBenefit: "Ensures no farming data is lost, guaranteeing continuous organic compliance records.",
    category: "edge_ai",
  },
  {
    id: "4",
    name: "Optical & Multispectral Camera",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?w=800&q=80",
    description: "Drone-mountable camera for calculating NDVI (Normalized Difference Vegetation Index).",
    pricePerMonth: 120,
    available: true,
    organicBenefit: "Detects early crop stress before visual symptoms appear.",
    category: "sensor",
    // 昂貴設備非常適合放團購共享
    groupDiscount: {
      current: 2,
      needed: 4,
      savings: "50% off monthly rental (Shared Flight Path)",
    },
  },
  {
    id: "5",
    name: "Crop Physiological Sensor",
    icon: Microscope,
    image: "https://images.unsplash.com/photo-1530836369250-ef71a3f5e481?w=800&q=80",
    description: "Attaches to plant stems to measure sap flow and micro-variations in stalk diameter.",
    pricePerMonth: 85,
    available: false,
    organicBenefit: "Provides deep insights into plant health and natural resilience.",
    category: "sensor",
  },
  {
    id: "6",
    name: "AI Crop Disease Vision System",
    icon: Bot,
    image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=800&q=80",
    description: "Real-time image recognition software for early pest and disease classification.",
    pricePerMonth: 50,
    available: true,
    organicBenefit: "Identifies pests instantly, allowing for targeted biological control rather than blanket spraying.",
    category: "edge_ai",
  },
  {
    id: "7",
    name: "Eco-Friendly Pest Management Kit",
    icon: Bug,
    image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=800&q=80",
    description: "Includes pheromone traps, natural predators (ladybugs), and neem oil dispensers.",
    pricePerMonth: 75,
    available: true,
    organicBenefit: "100% compliant with USDA and local organic pest management standards.",
    category: "service",
    // 🚨 生物防治很適合鄰居一起做，效果更好！
    groupDiscount: {
      current: 8,
      needed: 10,
      savings: "Free expert consultation on biological pest control",
    },
  },
  {
    id: "8",
    name: "Smart Water Resource Monitor",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1738598665698-7fd7af4b5e0c?w=800&q=80",
    description: "Automated irrigation controller synced with your soil moisture sensors.",
    pricePerMonth: 40,
    available: true,
    organicBenefit: "Conserves water and prevents root rot common in organic transition phases.",
    category: "sensor",
  },
  {
    id: "9",
    name: "AI Agronomist Subscription",
    icon: Bot,
    image: "https://images.unsplash.com/photo-1677126577258-1a82fdf1a976?w=800&q=80",
    description: "24/7 personalized AI consultant analyzing your sensor data to provide actionable organic farming advice.",
    pricePerMonth: 25,
    available: true,
    organicBenefit: "Replaces expensive conventional consultants. Tailored specifically for organic transition.",
    category: "edge_ai",
  },
];

export function EquipmentRental() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredEquipment = selectedCategory === "all"
    ? equipmentList
    : equipmentList.filter((eq) => eq.category === selectedCategory);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="inline-block mb-4 px-6 py-2 bg-amber-100 rounded-full">
          <span className="text-amber-800 font-bold text-sm">🌐 OrganicCrop Subscription Hub</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Technology & Sensors</h1>
        <p className="text-gray-600">Upgrade your farm with affordable, subscription-based IoT and AI solutions.</p>
      </motion.div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mb-8">
        {[
          { value: "all", label: "All Technologies" },
          { value: "sensor", label: "IoT Sensors" },
          { value: "edge_ai", label: "Edge Computing & AI" },
          { value: "service", label: "Biological Services" },
        ].map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === cat.value
                ? "bg-green-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipment.map((equipment, index) => {
          const Icon = equipment.icon;
          return (
            <motion.div
              key={equipment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-xl flex flex-col ${
                !equipment.available ? "opacity-60 grayscale" : ""
              }`}
            >
              <div className="relative h-48 overflow-hidden shrink-0">
                <img src={equipment.image} alt={equipment.name} className="w-full h-full object-cover" />
                
                {/* 🚨 圖片右上角的橘色標籤 */}
                {equipment.groupDiscount && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    COMMUNITY DEAL
                  </div>
                )}
                
                <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                  <Leaf className="w-3 h-3" /> API READY
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3 shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gray-800">${equipment.pricePerMonth}</span>
                    <span className="text-sm text-gray-500">/mo</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2 h-14 line-clamp-2 shrink-0">{equipment.name}</h3>
                <p className="text-sm text-gray-600 mb-4 h-10 line-clamp-2 shrink-0">{equipment.description}</p>

                <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200 h-20 shrink-0">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-green-800 line-clamp-3">{equipment.organicBenefit}</p>
                  </div>
                </div>

                {/* 🚨 這裡就是那個橘色進度條框框！ */}
                {equipment.groupDiscount && (
                  <div className="mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200 shrink-0 mt-auto">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-orange-600" />
                      <span className="text-xs font-medium text-orange-800">
                        {equipment.groupDiscount.current}/{equipment.groupDiscount.needed} nearby farmers joined
                      </span>
                    </div>
                    <div className="w-full bg-orange-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full transition-all"
                        style={{
                          width: `${(equipment.groupDiscount.current / equipment.groupDiscount.needed) * 100}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-orange-700">
                      <strong>{equipment.groupDiscount.needed - equipment.groupDiscount.current} more</strong> to unlock: <br/>{equipment.groupDiscount.savings}
                    </p>
                  </div>
                )}

                {/* 確保沒有橘色框框的卡片，按鈕也能對齊底部 */}
                <div className={equipment.groupDiscount ? "mt-4" : "mt-auto pt-4"}>
                  <button
                    disabled={!equipment.available}
                    className={`w-full py-3 rounded-lg font-medium transition-colors ${
                      equipment.available
                        ? "bg-gray-900 text-white hover:bg-green-600"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {equipment.available ? "Subscribe & Deploy" : "Out of Stock"}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}