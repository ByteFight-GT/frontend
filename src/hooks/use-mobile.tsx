import * as React from "react"

// tailwind 'lg'
const MOBILE_BREAKPOINT = 1024

type UseIsMobileOptions = {
  breakpoint?: number;
}
export function useIsMobile({
  breakpoint = MOBILE_BREAKPOINT,
}: UseIsMobileOptions) {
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

  return !!isMobile
}