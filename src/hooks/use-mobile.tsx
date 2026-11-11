import * as React from "react"

// tailwind 'lg'
export const MOBILE_BREAKPOINT = 1024

export function useIsMobile(breakpoint: number = MOBILE_BREAKPOINT): boolean | undefined {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < breakpoint);
    }
    mql.addEventListener("change", onChange)
    onChange(); // init
    return () => mql.removeEventListener("change", onChange)
  }, [breakpoint])

  return isMobile;
}