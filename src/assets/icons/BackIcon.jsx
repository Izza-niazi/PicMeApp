import * as React from "react";

const BackIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    {/* Background Circle */}
    <circle cx="15" cy="15" r="15" fill="#069CB7" />

    {/* White Arrow centered in the circle */}
    <path
      fill="#fff"
      d="M19.5 14.187a.813.813 0 0 1-.812.813H9.628l3.96 3.96a.819.819 0 1 1-1.158 1.158l-5.867-5.867a.09.09 0 0 1 0-.128l5.867-5.867a.806.806 0 1 1 1.143 1.137l-3.945 3.98h9.06c.448 0 .812.364.812.813Z"
    />
  </svg>
);

export default BackIcon;
