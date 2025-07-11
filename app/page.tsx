import Image from "next/image";
import Header from "./components/Header";
import Galerie from "./components/Galerie";
import VillaInfo from "./components/VillaInfo";
import  { ReservationForm } from "./components/Reservation";

export default function Home() {
  return (
    <>
      <Header />
      <Galerie />
      <VillaInfo
        surface={180}
        bedrooms={6}
        bathrooms={3}
        hasPool={true}
        hasKitchen={true}
      />

      <ReservationForm/>
    </>
  );
}
