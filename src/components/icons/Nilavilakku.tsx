import { Sun } from "lucide-react";

interface NilavilakkuProps {
  className?: string;
}

export default function Nilavilakku({ className = "" }: NilavilakkuProps) {
  return (
    <Sun className={className} />
  );
}