import MobileHomepage from './MobileHomepage'
import SafariBottomOverlay from './components/SafariBottomOverlay'

export default function App() {
  return (
    <div className="flex min-h-svh w-full items-start justify-center bg-black px-4 py-8">
      <div className="phone-bezel max-w-[calc(100%+4px)] shrink-0">
        <div className="phone-screen relative isolate h-[844px] w-[390px] max-w-full shrink-0">
          <div
            id="homepage-scroll"
            className="h-full min-h-0 overflow-y-auto bg-white pb-[96px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <MobileHomepage />
          </div>
          <SafariBottomOverlay />
        </div>
      </div>
    </div>
  )
}
