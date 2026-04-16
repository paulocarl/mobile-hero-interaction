const imgReload = 'https://www.figma.com/api/mcp/asset/c29de886-7fff-4b3d-bf27-06ff07dfd1e8'
const imgSiteSettings = 'https://www.figma.com/api/mcp/asset/fe375cf6-1096-4eed-8a2d-7772bef00bf4'

function IconChevronBack({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function IconMore({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  )
}

/** iOS Safari–style compact tab bar / address chrome (Figma node 19:34430) */
export default function SafariBottomOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-[10px] pb-[max(10px,env(safe-area-inset-bottom,0px))] pt-3"
      data-node-id="19:34430"
      data-name="Tabs Mode Compact"
    >
      <div className="pointer-events-auto flex w-full max-w-full items-center justify-center gap-[10px]">
        <button
          type="button"
          className="flex size-[48px] shrink-0 items-center justify-center rounded-[24px] border border-white bg-[rgba(250,250,250,0.7)] shadow-[0px_2px_40px_0px_rgba(0,0,0,0.1)] backdrop-blur-[12px]"
          aria-label="Back"
        >
          <IconChevronBack className="h-6 w-6 text-[#1b1b1b]" />
        </button>

        <div className="relative h-[48px] w-[218px] shrink-0 rounded-[24px] border border-white bg-[rgba(250,250,250,0.7)] shadow-[0px_2px_42px_0px_rgba(0,0,0,0.1)] backdrop-blur-[12px]">
          <img alt="" className="absolute left-[14px] top-1/2 h-[18px] w-[15px] -translate-y-1/2 object-contain" src={imgSiteSettings} />
          <p
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 truncate px-12 text-center text-[17px] font-medium leading-none text-[#1b1b1b]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif' }}
          >
            growtherapy.com
          </p>
          <img alt="" className="absolute right-[12px] top-1/2 h-[18px] w-[15px] -translate-y-1/2 object-contain" src={imgReload} />
        </div>

        <button
          type="button"
          className="flex size-[48px] shrink-0 items-center justify-center rounded-[24px] border border-white bg-[rgba(250,250,250,0.7)] shadow-[0px_2px_40px_0px_rgba(0,0,0,0.1)] backdrop-blur-[12px]"
          aria-label="More"
        >
          <IconMore className="h-5 w-5 text-[#1b1b1b]" />
        </button>
      </div>
    </div>
  )
}
