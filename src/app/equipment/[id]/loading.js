import { Skeleton } from "@/components/ui/skeleton";

export default function EquipmentLoading() {
  return (
    <div className="container-x py-10">
      <Skeleton className="h-4 w-52" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
          <Skeleton className="mt-6 h-36 rounded-xl" />
        </div>
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}
