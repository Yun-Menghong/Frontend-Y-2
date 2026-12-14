import Image from "next/image";

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <Image
        src="/Loading.svg"
        width={150}
        height={150}
        alt="Loading"
        priority
      />
    </div>
  );
}
