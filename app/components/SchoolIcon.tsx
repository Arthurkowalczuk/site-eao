import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  School,
  UsersRound,
  Utensils,
} from "lucide-react";

const icons = {
  arrow: ArrowRight,
  book: BookOpen,
  calendar: CalendarDays,
  check: Check,
  clock: Clock3,
  document: FileText,
  graduation: GraduationCap,
  mail: Mail,
  pin: MapPin,
  phone: Phone,
  school: School,
  users: UsersRound,
  meal: Utensils,
};

export type SchoolIconName = keyof typeof icons;

export default function SchoolIcon({
  name,
  className = "h-5 w-5",
}: {
  name: SchoolIconName;
  className?: string;
}) {
  const Icon = icons[name];

  return (
    <Icon
      aria-hidden="true"
      className={className}
      focusable="false"
      strokeWidth={1.8}
    />
  );
}
