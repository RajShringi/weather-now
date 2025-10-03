import Navbar from "@/components/Navbar";
import Search from "@/components/Search";
import WeatherReport from "@/components/WeatherReport";

export default function Home() {
  return (
    <div className={`bg-primary-900 text-primary-0 h-screen overflow-auto`}>
      <div className="container mx-auto overflow-auto flex flex-col gap-8 px-4 sm:px-6 lg:px-8 sm:py-8 pt-6 pb-10">
        <Navbar />
        <Search />
        <WeatherReport />
      </div>
    </div>
  );
}
