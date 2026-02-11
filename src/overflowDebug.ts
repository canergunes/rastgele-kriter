type Offender = {
  selector: string;
  overflow: number;
  rect: { left: number; right: number; width: number };
};

function buildSelector(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const id = (el as HTMLElement).id ? `#${(el as HTMLElement).id}` : "";
  const className =
    (el as HTMLElement).className && typeof (el as HTMLElement).className === "string"
      ? "." + (el as HTMLElement).className.trim().replace(/\s+/g, ".")
      : "";
  return `${tag}${id}${className}`;
}

export function overflowDebug(spinning: boolean) {
  if (!import.meta.env.DEV) return;

  const label = spinning ? "spinning=true" : "spinning=false";
  requestAnimationFrame(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    console.log(`[overflow-debug] ${label}`, { clientWidth: vw, scrollWidth: sw, overflow: sw - vw });

    if (sw <= vw) return;

    const offenders: Offender[] = [];
    const all = document.querySelectorAll("*");
    for (const el of all) {
      const rect = el.getBoundingClientRect();
      const overflowRight = rect.right - vw;
      const overflowLeft = -rect.left;
      const overflow = Math.max(overflowRight, overflowLeft, 0);
      if (overflow > 0.5) {
        offenders.push({
          selector: buildSelector(el),
          overflow: Math.round(overflow),
          rect: {
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          },
        });
      }
    }

    const top = offenders.sort((a, b) => b.overflow - a.overflow).slice(0, 10);
    console.table(top);
  });
}
