import Image from "next/image";

export default function HourForecast() {
  return (
    <div className="flex items-center justify-between px-2 py-2 bg-primary-700 rounded-lg">
      <div className="flex items-center">
        <Image
          src={"/images/icon-sunny.webp"}
          alt="fog"
          width={40}
          height={40}
        />
        <div>3 PM</div>
      </div>
      <span>20°</span>
    </div>
  );
}
