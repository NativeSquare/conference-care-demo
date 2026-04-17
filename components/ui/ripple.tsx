import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"
import { cn } from "@/lib/utils"

interface RippleProps extends ComponentPropsWithoutRef<"div"> {
  mainCircleSize?: number
  mainCircleOpacity?: number
  numCircles?: number
  /** Use synced animation (burst on beam arrival) instead of continuous */
  sync?: boolean
}

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  sync = false,
  className,
  ...props
}: RippleProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 select-none",
        className
      )}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70
        const t = i / Math.max(numCircles - 1, 1)

        // First ring matches logo gradient (#5B8AF7 → #3A62E0), then fades out
        const borderAlpha = i === 0 ? 0.8 : 0.5 - t * 0.25
        const bgAlpha = i === 0 ? 0.35 : 0.15 - t * 0.1
        const innerShadowAlpha = i === 0 ? 0.5 : 0.3 - t * 0.15
        const outerGlowBlur = 10 + i * 4
        const outerGlowAlpha = i === 0 ? 0.3 : 0.15 - t * 0.08
        const blueColor = i === 0 ? "91, 138, 247" : "75, 124, 246"
        const borderColor = i === 0 ? "58, 98, 224" : "75, 124, 246"

        return (
          <div
            key={i}
            className={sync ? "animate-ripple-sync absolute rounded-full" : "animate-ripple absolute rounded-full"}
            style={{
              "--i": i,
              width: `${size}px`,
              height: `${size}px`,
              borderStyle: "solid",
              borderWidth: `${2 - t * 0.5}px`,
              borderColor: `rgba(${borderColor}, ${borderAlpha.toFixed(3)})`,
              background: i === 0
                ? "radial-gradient(circle, #5B8AF7 0%, #3A62E0 100%)"
                : `rgba(${blueColor}, ${bgAlpha.toFixed(3)})`,
              boxShadow: [
                `inset 1px 2px 6px rgba(${blueColor}, ${innerShadowAlpha.toFixed(3)})`,
                `inset -1px -1px 3px rgba(255, 255, 255, ${i === 0 ? "0.3" : "0.6"})`,
                `0 0 ${outerGlowBlur}px rgba(${blueColor}, ${outerGlowAlpha.toFixed(3)})`,
              ].join(", "),
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%) scale(1)",
            } as CSSProperties}
          />
        )
      })}
    </div>
  )
})
Ripple.displayName = "Ripple"
