"use client";
import { FC } from "react";
import { CookingPot, Waves, Bath, Bed, Square } from "lucide-react";

interface VillaInfoProps {
  surface: number;
  bedrooms: number;
  bathrooms: number;
  hasPool: boolean;
  hasKitchen: boolean;
}

const VillaInfo: FC<VillaInfoProps> = ({
  surface,
  bedrooms,
  bathrooms,
  hasPool,
  hasKitchen,
}) => {
  return (
    <div className="max-w-[800px] mx-auto p-6 bg-white shadow-lg rounded-md ">
      <h2 className="text-2xl font-semibold mb-4">Informations sur la Villa</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center space-x-2">
          {hasPool && <Waves className="text-blue-500" />}
          <span className="text-lg font-medium">Piscine</span>
        </div>

        <div className="flex items-center space-x-2">
          {hasKitchen && <CookingPot className="text-green-500" />}
          <span className="text-lg font-medium">Cuisine Aménagée</span>
        </div>

        <div className="flex items-center space-x-2">
          <Bath className="text-purple-500" />
          <span className="text-lg font-medium">
            {bathrooms} Salle(s) de Bain
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Bed className="text-yellow-500" />
          <span className="text-lg font-medium">{bedrooms} Chambre(s)</span>
        </div>

        <div className="flex items-center space-x-2">
          <Square className="text-gray-500" />
          <span className="text-lg font-medium">{surface} m²</span>
        </div>
      </div>
      <p className="mt-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae qui architecto quae, vel libero eum?</p>
    </div>
  );
};

export default VillaInfo;
