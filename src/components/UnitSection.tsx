import Image from "next/image";

interface UnitSectionProps {
  title: string;
  options: { value: string; unit: string }[];
  unit: string;
}

export default function UnitSection({
  title,
  options,
  unit,
}: UnitSectionProps) {
  return (
    <div className="flex flex-col gap-2">
      <h6 className="text-primary-300 text-xs px-2">{title}</h6>
      {options.map((opt, index) => {
        return (
          <div
            key={index}
            className={`flex items-center justify-between py-2 px-2 rounded-lg ${
              opt.unit === unit ? "bg-primary-700" : ""
            }`}
          >
            <span>{opt.value}</span>
            {opt.unit === unit && (
              <Image
                src={"/images/icon-checkmark.svg"}
                alt="icon-checkmark"
                width={14}
                height={14}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
