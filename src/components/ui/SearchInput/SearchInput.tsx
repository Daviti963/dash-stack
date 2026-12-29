import styles from "./SearchInput.module.css";
import { ComponentProps } from "react";
type SearchInputProps = {
  className?: string;
} & ComponentProps<"input">;

export default function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <g opacity="0.5">
            <path
              d="M9.1441 11.9863C11.8739 10.8261 13.1464 7.67265 11.9863 4.94282C10.8261 2.21298 7.67265 0.940497 4.94281 2.10065C2.21297 3.2608 0.94049 6.41426 2.10064 9.1441C3.2608 11.8739 6.41426 13.1464 9.1441 11.9863Z"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="black"
            />
            <path
              d="M10.8408 10.8407L15.0062 15.0066"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="black"
            />
          </g>
        </svg>
      </span>
      <input type="search" {...props} />
    </div>
  );
}
