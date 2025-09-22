import { cn } from "@/lib/utils"

export const VroomVroomLogo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      <path d="M5 11.5a2.5 2.5 0 0 1 5 0V13h-5v-.5Z" />
      <path d="M14 11.5a2.5 2.5 0 0 1 5 0V13h-5v-.5Z" />
      <path d="M2 13h20" />
      <path d="M4.5 13.5 3 18" />
      <path d="M19.5 13.5 21 18" />
      <path d="M5 13 4 9" />
      <path d="m19 13 1-4" />
      <path d="M9 9h6" />
    </svg>
  );
  
