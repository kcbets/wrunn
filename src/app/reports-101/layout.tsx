import { ReportsShell } from "@/components/ReportsShell";

export default function ReportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ReportsShell>{children}</ReportsShell>;
}
