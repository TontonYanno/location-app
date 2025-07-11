"use client";
import React, { FC } from "react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Galerie: React.FC = () => {
  const images = [
    "/img1.jpg",
    "/img2.jpg",
    "/img3.jpg",
    "/img4.jpg",
    "/img5.jpg",
    "/img6.jpg",
  ];
  const [selectedImage, setSelectedImage] = useState<string>(images[0]);
  return (
    <div className="max-w-[1200px] mx-auto my-12 px-4">
      <div className="flex flex-col md:flex-row md:items-card md:justify-center ">
        <div className="w-full h-[300px] md:h-[600px] md:w-3/4 ">
          <img
            src={selectedImage}
            alt="Selected"
            className="w-full h-full object-cover rounded-lg shadow-lg"
          />
        </div>

        <div className="flex md:flex-col space-x-4 md:space-y-4 md:space-x-0 mt-4 md:mt-0 md:ml-4 overflow-x-auto md:overflow-x-visible">
          {images.map((images, index) => (
            <div>
              <img
                key={index}
                src={images}
                alt={`Thumbnail ${index + 1}`}
                className={`w-full h-16 object-cover rounded-md cursor-pointer transition-all duration-300 ${
                  selectedImage === images ? "ring-2 ring-yellow-500" : ""
                }`}
                onClick={() => setSelectedImage(images)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Galerie;
