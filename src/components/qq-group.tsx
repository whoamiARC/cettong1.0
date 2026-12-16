import { Users } from "lucide-react";

export function QQGroup() {
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
      <span className="inline-flex items-center gap-1.5">
        <Users aria-hidden="true" className="size-4 text-primary" />
        四六级备考 QQ 群
      </span>
      <strong className="select-all whitespace-nowrap font-mono text-base tracking-wide text-foreground">
        730715477
      </strong>
    </p>
  );
}
