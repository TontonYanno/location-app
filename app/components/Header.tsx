import React from "react";
import { Button } from "@/components/ui/button";


export default function Header() {
  return (
    <section
      className="relative h-screen flex items-center justify-center bg-fi bg-center bg-cover "
      style={{ backgroundImage: "url('/img-home.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>

      <div className="relative text-center p-6">
        <h1 className="text-4xl md:text-6xl font-bold md-4 text-white">
          Welcome to Our Location App
        </h1>
        <p className="text-lg md:text-2xl text-white">
          Voyager vers une destination de rêve avec nous 
        </p>
        
        <Button  className="mt-4 bg-yellow-500 rounded-full hover:bg-yellow-600 text-white">
          Reserver une chambre
        </Button>
      </div>
    </section>
  );
}
