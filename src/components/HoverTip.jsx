import { Children, cloneElement, useId } from "react";

/**
 * Hover-only tooltip wrapper (hidden on touch devices via CSS media query).
 * Wraps a single child element and shows a pill tooltip on hover/focus.
 * The child is given `aria-describedby` pointing at the tooltip.
 */
export default function HoverTip({ label, side = "top", className = "", children }) {
  const id = useId();
  const child = Children.only(children);
  return (
    <span className={`tip-wrap relative ${className}`}>
      {cloneElement(child, { "aria-describedby": id })}
      <span role="tooltip" id={id} className={`tip tip--${side}`}>
        {label}
      </span>
    </span>
  );
}
