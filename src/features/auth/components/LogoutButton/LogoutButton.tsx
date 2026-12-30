import type { ReactNode } from "react";
import { logout } from "@/src/features/auth/actions/logout";

type LogoutButtonProps = {
  className?: string;
  children?: ReactNode;
};

export default function LogoutButton({
  className,
  children = "Logout",
}: LogoutButtonProps) {
  return (
    <form action={logout} className={className}>
      <button type="submit">{children}</button>
    </form>
  );
}
