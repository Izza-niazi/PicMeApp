import * as React from "react";

const EyeIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="25"
    height="24"
    fill="none"
    viewBox="0 0 25 24"
    {...props}
  >
    <path
      fill="#979797"
      fillRule="evenodd"
      d="M11.376 17.96q.45.04.927.04c5.033 0 9.227-6 9.227-6s-.687-.982-1.837-2.152zM14.871 6.495C14.053 6.187 13.191 6 12.303 6c-6.71 0-9.227 6-9.227 6s.769 1.834 2.59 3.473L9.227 12c0-1.657 1.377-3 3.076-3z"
      clipRule="evenodd"
    />
    {/* Line over the eye removed */}
  </svg>
);

export default EyeIcon;
