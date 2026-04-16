import { useEffect, useState } from 'react'
import {
  IconArrowRight,
  IconBars,
  IconCalendar,
  IconChevronDown,
  IconChevronRight,
  IconLocationArrow,
  IconStarSolid,
  IconUserGroup,
} from './components/FigmaIcons'
import { StatusBatteryIcon, StatusDataIcon, StatusWifiIcon } from './components/IOSStatusTrayIcons'

const imgProperty1Default = "https://www.figma.com/api/mcp/asset/050b0187-14f6-45df-88b4-0ed0402e8498";
const imgDivider = "https://www.figma.com/api/mcp/asset/9a466d67-2c64-4b09-a47d-16a672e1f0c0";
const imgProviderCardContainer = "https://www.figma.com/api/mcp/asset/7a85523e-5840-476c-b703-22aa7df75d57";
const imgProviderCardContainer1 = "https://www.figma.com/api/mcp/asset/64bc7301-4fea-4d87-a89b-402e14ca94e6";
const imgProviderCardContainer2 = "https://www.figma.com/api/mcp/asset/c5e641b0-4c4b-4560-97a9-c68ddc774f02";
const imgProviderCardContainer3 = "https://www.figma.com/api/mcp/asset/19d0dd44-ece9-4832-bc62-9a4e602755f4";
const imgGroup1321315823 = "https://www.figma.com/api/mcp/asset/732a8194-4233-4ee7-be7d-05aff5de7cc4";
const imgLine = "https://www.figma.com/api/mcp/asset/77e06b5f-697e-4fb2-ab4f-12f1d0014920";
const imgUnitedhealthcareVectorLogo20211 = "https://www.figma.com/api/mcp/asset/c418de33-e250-492a-bc6d-4a977bb2b8c1";
const imgGroup = "https://www.figma.com/api/mcp/asset/1e87c41c-2a3f-4c7b-833f-2b47a0357508";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/a2208353-e186-450d-8a95-80fdbad022a4";
const imgLogo = "https://www.figma.com/api/mcp/asset/de5d6a0e-cedd-4301-a39e-1c246799ecdd";

type ProviderCardContainerProps = {
  className?: string;
  property1?: "Default" | "Availibility" | "InPerson" | "FreqBooked" | "EndCard";
};

function ProviderCardContainer({ className, property1 = "Default" }: ProviderCardContainerProps) {
  const isDefault = property1 === "Default";
  const isEndCard = property1 === "EndCard";
  const baseDefault =
    "flex flex-col h-[534px] items-start relative rounded-[32px] w-[400px] justify-end p-[20px]";
  const baseEnd =
    "flex flex-col h-[534px] items-start relative rounded-[32px] w-[400px] bg-[#67555e] justify-center px-[24px] py-[24px]";
  return (
    <div
      className={className ?? (isEndCard ? baseEnd : baseDefault)}
      id={isEndCard ? "node-2_1625" : "node-2_1460"}
    >
      <div
        aria-hidden={isDefault ? "true" : undefined}
        className={
          isEndCard
            ? "flex gap-[8px] items-center justify-center leading-[0] relative shrink-0 text-white tracking-[-0.3px] w-full"
            : "absolute inset-0 pointer-events-none rounded-[32px]"
        }
        id={isEndCard ? "node-2_1626" : undefined}
      >
        {isDefault && <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />}
        <div
          className={
            isEndCard
              ? 'flex flex-col font-["Manrope:Regular",sans-serif] font-normal justify-center relative shrink-0 text-[length:24px] whitespace-nowrap'
              : "absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]"
          }
          id={isEndCard ? "node-2_1627" : undefined}
        >
          {isEndCard && <p className="leading-[29px]">See more</p>}
        </div>
        {isEndCard && (
          <div className="flex h-full w-[24px] shrink-0 items-center justify-center text-white" data-node-id="2:1628">
            <IconArrowRight className="h-5 w-5" strokeWidth={2.25} />
          </div>
        )}
      </div>
      {isDefault && (
        <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="2:1461">
          <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="2:1462" data-name="provider_card_name_license">
            <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="2:1463" data-name="name">
              <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="2:1464">
                <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2:1465">
            <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2:1466" data-name="provider_card_parent_detail_container">
              <div className="flex h-[22px] items-start relative shrink-0 w-full" data-node-id="2:1467" data-name="provider_card_detail_container">
                <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="2:1468" data-name="provider_card_rating_container">
                  <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="2:1469" data-name="icon">
                    <div className="flex shrink-0 items-center justify-center text-white" data-node-id="2:1470"><IconStarSolid className="h-3 w-3" /></div>
                  </div>
                  <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="2:1471">
                    <p className="leading-[18px]">0.0 (000)</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-start relative shrink-0 w-full" data-node-id="2:1479" data-name="provider_card_detail_container">
              <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="2:1480" data-name="provider_card_next_avail_container">
                <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="2:1481">
                  <p className="leading-[18px]">Specialty1</p>
                </div>
                <div className="relative shrink-0 size-[3px]" data-node-id="2:1482" data-name="divider">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                </div>
                <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="2:1483">
                  <p className="leading-[18px]">Specialty2</p>
                </div>
                <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="2:1484">
                  <p className="leading-[18px]">+ X more</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MobileHomepage() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false)

  useEffect(() => {
    const root = document.getElementById('homepage-scroll')
    const sentinel = document.getElementById('hero-end-sentinel')
    if (!root || !sentinel) return

    const io = new IntersectionObserver(
      ([entry]) => {
        setScrolledPastHero(!entry.isIntersecting)
      },
      { root, threshold: 0 }
    )
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  return (
    <div
      className="relative min-h-[2885px] w-[390px] max-w-full bg-white"
      data-node-id="716:17277"
      data-name="Mobile Homepage"
    >
      {/* Higher on page than hero/filter seam → sticky header + status flip to light mode after less scroll */}
      <div
        id="hero-end-sentinel"
        className="pointer-events-none absolute left-0 top-[120px] z-0 h-px w-full"
        aria-hidden
      />
      <div
        className={`sticky top-0 z-50 -mb-[56px] h-[56px] w-full max-w-[390px] ${
          scrolledPastHero ? 'bg-white' : 'bg-transparent'
        }`}
        data-node-id="I716:17277;669:102865"
        data-name="Time"
      >
        <div
          className="absolute left-10 right-8 top-[18px] flex h-[25px] items-center justify-between"
          data-node-id="I716:17277;669:102865;426:535"
          data-name="ui-lock-top"
        >
          <div
            className="flex h-[22px] min-w-[52px] items-center"
            data-node-id="I716:17277;669:102865;426:536"
            data-name="system-ui-left"
          >
            <div
              className={`flex flex-col justify-center font-semibold leading-none text-[14px] ${
                scrolledPastHero ? 'text-[#2c2b2a]' : 'text-white'
              }`}
              data-node-id="I716:17277;669:102865;426:537"
              style={{
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif',
              }}
            >
              <p className="leading-none">9:45</p>
            </div>
          </div>
          <div
            className={`flex shrink-0 items-center gap-1.5 ${
              scrolledPastHero ? 'text-[#2c2b2a]' : 'text-white'
            }`}
            data-node-id="I716:17277;669:102865;426:538"
            data-name="system-ui-right"
          >
            <StatusDataIcon className="h-[11px] w-[18px] shrink-0" />
            <StatusWifiIcon className="h-[13px] w-[18px] shrink-0" />
            <StatusBatteryIcon className="h-3 w-[26px] shrink-0" />
          </div>
        </div>
      </div>
      <header
        className={`z-[40] flex w-full max-w-[390px] items-center justify-between px-6 ${
          scrolledPastHero
            ? 'header-sticky-slide-in sticky top-[44px] min-h-[64px] bg-white py-5 text-[#2c2b2a] shadow-[0_1px_0_rgba(0,0,0,0.06)]'
            : 'absolute left-0 top-[60px] bg-transparent pb-5 text-white'
        }`}
        data-node-id="I716:17277;669:102735"
        data-name="Container"
      >
        <div className="relative h-[16px] w-[100px] shrink-0" data-node-id="I716:17277;669:102751" data-name="Logo">
          <img
            alt=""
            className={`absolute inset-0 size-full max-w-none object-contain object-left ${
              scrolledPastHero ? 'brightness-0' : ''
            }`}
            src={imgGroup1321315823}
          />
        </div>
        <div
          className="flex w-[152px] shrink-0 items-center justify-end gap-4"
          data-node-id="I716:17277;669:102752"
          data-name="Back Button"
        >
          <div
            className="font-[family-name:'Manrope:Regular',sans-serif] text-[16px] leading-[18px] tracking-[0px]"
            data-node-id="I716:17277;669:102753"
          >
            <p className="leading-[18px]">Log in</p>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center"
            data-node-id="I716:17277;669:102754"
          >
            <IconBars className="h-5 w-5" strokeWidth={2.25} />
          </button>
        </div>
      </header>
      <div
        className="absolute left-[-7px] top-[-110px] h-[586px] w-[398px] overflow-hidden"
        data-node-id="I716:17277;669:102588"
        data-name="42 1"
        aria-hidden
      >
        <img
          alt=""
          src="/herobg.png"
          className="absolute inset-0 size-full max-w-none object-cover object-[50%_0%]"
          decoding="async"
          draggable={false}
        />
      </div>
      <div className="absolute left-0 top-0 z-[1] h-[508px] w-[390px]" data-node-id="I716:17277;669:102615" data-name="Hero/Filter">
        <div className="absolute flex flex-col gap-[16px] items-center justify-center left-0 px-[24px] top-[131px] w-[390px]" data-node-id="I716:17277;669:102616" data-name="Header/Filter">
          <p
            className="font-[family-name:'Manrope',sans-serif] font-[350] leading-[50px] min-w-full relative shrink-0 text-[color:white] text-[length:48px] text-center tracking-[-1px] w-[min-content] whitespace-pre-wrap"
            data-node-id="I716:17277;669:102617"
          >
            {`Mental health made easy, `}
            <br aria-hidden="true" />
            covered by insurance
          </p>
        </div>
      </div>
      <div className="absolute z-[2] bg-white flex flex-col gap-[12px] items-center justify-center left-0 pb-[16px] pt-[16px] px-[24px] rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_-435px_122px_0px_rgba(0,40,71,0),0px_-278px_111px_0px_rgba(0,40,71,0.01),0px_-157px_94px_0px_rgba(0,40,71,0.05),0px_-70px_70px_0px_rgba(0,40,71,0.09),0px_-17px_38px_0px_rgba(0,40,71,0.1)] top-[391px] w-[390px]" data-node-id="I716:17277;669:102619" data-name="Homepage_filters_bar">
        {/* Talk therapy / medication — Figma 724:108046 (HP → Profile Experience Debt Sprint) */}
        <div
          className="relative flex w-full max-w-[342px] shrink-0 items-center gap-px rounded-[19998px] border border-solid border-[#e6e3dc]"
          data-node-id="724:108046"
          data-name="2"
        >
          <div
            className="flex w-[170px] shrink-0 items-center justify-center gap-1 rounded-[19998px] bg-[#e9e6e0] px-4 py-3"
            data-node-id="724:108047"
            data-name="Button"
          >
            <div
              className="flex flex-col justify-center font-[family-name:'Manrope',sans-serif] text-center text-[16px] font-semibold leading-[18px] tracking-[0px] text-[#2c2b2a] whitespace-nowrap"
              data-node-id="I724:108047;3012:10289"
            >
              <p>Talk Therapy</p>
            </div>
          </div>
          <div
            className="flex w-[170px] shrink-0 items-center justify-center gap-1 rounded-[19998px] px-4 py-3"
            data-node-id="724:108048"
            data-name="Button"
          >
            <div
              className="flex flex-col justify-center font-[family-name:'Manrope',sans-serif] text-center text-[16px] font-normal leading-[18px] tracking-[0px] text-[#2c2b2a] whitespace-nowrap"
              data-node-id="I724:108048;3012:10289"
            >
              <p>Medication</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[12px] items-start justify-center relative shrink-0 w-full" data-node-id="I716:17277;669:102623" data-name="Filters Section">
          <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102625" data-name="Filters Container">
            <div className="bg-[white] flex items-center justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102626" data-name="Select">
              <div className="bg-[white] border border-[#e6e3dc] border-solid flex-[1_0_0] min-w-px relative rounded-tl-[20px] rounded-tr-[20px]" data-node-id="I716:17277;669:102626;24021:65809" data-name="Filter Container">
                <div className="bg-clip-padding border border-[transparent] border-solid flex gap-[16px] items-center pl-[20px] pr-[16px] py-[18px] relative size-full">
                  <div className="flex flex-[1_0_0] flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px overflow-hidden relative text-[color:#2c2b2a] text-[length:14px] text-ellipsis tracking-[0px] whitespace-nowrap" data-node-id="I716:17277;669:102626;24021:65810">
                    <p className="leading-[16px] overflow-hidden text-[14px] text-ellipsis">New York</p>
                  </div>
                  <div className="flex flex-col items-center justify-center pr-[4px] relative shrink-0 w-[16px]" data-node-id="I716:17277;669:102626;24021:65811" data-name="Filter Icon">
                    <div
                      className="flex h-[16px] w-[16px] shrink-0 items-center justify-center text-[#2c2b2a]"
                      data-node-id="I716:17277;669:102626;24021:65812"
                    >
                      <IconChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[white] border-0 border-[#e6e3dc] border-solid flex items-center justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102627" data-name="Select">
              <div className="bg-[white] border-[#e3dfd7] border-l border-r border-solid flex-[1_0_0] min-w-px relative" data-node-id="I716:17277;669:102627;24021:65809" data-name="Filter Container">
                <div className="bg-clip-padding border-[transparent] border-l border-r border-solid flex gap-[16px] items-center pl-[20px] pr-[16px] py-[18px] relative size-full">
                  <div className="flex flex-[1_0_0] flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px overflow-hidden relative text-[color:#696864] text-[length:14px] text-ellipsis tracking-[0px] whitespace-nowrap" data-node-id="I716:17277;669:102627;24021:65810">
                    <p className="leading-[16px] overflow-hidden text-[14px] text-ellipsis">Which insurance do you have?</p>
                  </div>
                  <div className="flex flex-col items-center justify-center pr-[4px] relative shrink-0 w-[16px]" data-node-id="I716:17277;669:102627;24021:65811" data-name="Filter Icon">
                    <div
                      className="flex h-[16px] w-[16px] shrink-0 items-center justify-center text-[#2c2b2a]"
                      data-node-id="I716:17277;669:102627;24021:65812"
                    >
                      <IconChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[white] border-0 border-[#e6e3dc] border-solid flex items-center justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102628" data-name="Select">
              <div className="bg-[white] border border-[#e3dfd7] border-solid flex-[1_0_0] min-w-px relative rounded-bl-[20px] rounded-br-[20px]" data-node-id="I716:17277;669:102628;24021:65809" data-name="Filter Container">
                <div className="bg-clip-padding border border-[transparent] border-solid flex gap-[16px] items-center pl-[20px] pr-[16px] py-[18px] relative size-full">
                  <div className="flex flex-[1_0_0] flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px overflow-hidden relative text-[color:#696864] text-[length:14px] text-ellipsis tracking-[0px] whitespace-nowrap" data-node-id="I716:17277;669:102628;24021:65810">
                    <p className="leading-[16px] overflow-hidden text-[14px] text-ellipsis">What do you want help with?</p>
                  </div>
                  <div className="flex flex-col items-center justify-center pr-[4px] relative shrink-0 w-[16px]" data-node-id="I716:17277;669:102628;24021:65811" data-name="Filter Icon">
                    <div
                      className="flex h-[16px] w-[16px] shrink-0 items-center justify-center text-[#2c2b2a]"
                      data-node-id="I716:17277;669:102628;24021:65812"
                    >
                      <IconChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#2c2b2a] flex h-[56px] min-h-[56px] items-center justify-center gap-[4.049px] px-[16.194px] relative rounded-[20159.275px] shrink-0 w-full" data-node-id="I716:17277;669:102630" data-name="Button">
            <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14.34px] text-[color:#fcfbfb] text-center whitespace-nowrap" data-node-id="I716:17277;669:102630;3012:10289">
              <p className="leading-[16.391px]">Find a provider</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex flex-col gap-[0px] items-center left-0 top-[861px] w-[390px]" data-node-id="I716:17277;669:102631" data-name="Sidebar">
        <div className="flex flex-col gap-[88px] items-center relative shrink-0 w-[342px]" data-node-id="I716:17277;669:102632" data-name="Sidebar Content">
          <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102633" data-name="mobile carousel">
            <div className="flex items-center justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102634" data-name="carousel_header_container">
              <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px relative" data-node-id="I716:17277;669:102635" data-name="carousel_title_container">
                <div className="flex flex-row items-center self-stretch">
                  <div className="flex h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102636" data-name="carousel_text_title">
                    <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:#2c2b2a] text-[length:24px] tracking-[-0.25px] whitespace-nowrap" data-node-id="I716:17277;669:102637">
                      <p className="leading-[29px]">Available within 5 days</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row items-center self-stretch">
                  <div
                    className="flex h-full items-center justify-center relative shrink-0 text-[#2c2b2a]"
                    data-node-id="I716:17277;669:102638"
                    data-name="carousel_clickin_icon"
                  >
                    <IconChevronRight className="h-[15px] w-[15px]" strokeWidth={2.25} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative -ml-[24px] w-[390px] max-w-none shrink-0 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-node-id="I716:17277;669:102643" data-name="carousel_h_cardstack_container">
              <div className="flex min-w-min gap-[12px] items-start px-6">
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102644" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProviderCardContainer} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1465:108144">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1465:108145" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1465:108146" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102644;1465:108147">
                        <p className="leading-[29px]">Alice Johnson, LCSW</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1465:108148">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1465:108149" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1465:108150" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102644;1465:108151" data-name="provider_card_rating_container">
                          <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102644;2150:27809" data-name="icon">
                            <div className="flex shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102644;2150:27810"><IconStarSolid className="h-3 w-3" /></div>
                          </div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102644;1465:108154">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px]" data-node-id="I716:17277;669:102644;1465:108155" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[14px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102644;2150:34215"><IconCalendar className="h-3.5 w-3.5" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102644;1465:108158">
                            <p className="leading-[18px]">Available Mon, Oct 16</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102644;1741:12185" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102644;1741:12186" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102644;1741:12187">
                          <p className="leading-[18px]">CBT</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102644;1741:12188" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102644;1741:12189">
                          <p className="leading-[18px]">Anxiety Disorders</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102644;1741:12190">
                          <p className="leading-[18px]">+ 2 more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102645" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProviderCardContainer1} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1465:108144">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1465:108145" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1465:108146" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102645;1465:108147">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1465:108148">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1465:108149" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1465:108150" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102645;1465:108151" data-name="provider_card_rating_container">
                          <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102645;2150:27809" data-name="icon">
                            <div className="flex shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102645;2150:27810"><IconStarSolid className="h-3 w-3" /></div>
                          </div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102645;1465:108154">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px]" data-node-id="I716:17277;669:102645;1465:108155" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[14px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102645;2150:34215"><IconCalendar className="h-3.5 w-3.5" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102645;1465:108158">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102645;1741:12185" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102645;1741:12186" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102645;1741:12187">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102645;1741:12188" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102645;1741:12189">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102645;1741:12190">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102646" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1465:108144">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1465:108145" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1465:108146" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102646;1465:108147">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1465:108148">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1465:108149" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1465:108150" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102646;1465:108151" data-name="provider_card_rating_container">
                          <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102646;2150:27809" data-name="icon">
                            <div className="flex shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102646;2150:27810"><IconStarSolid className="h-3 w-3" /></div>
                          </div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102646;1465:108154">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px]" data-node-id="I716:17277;669:102646;1465:108155" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[14px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102646;2150:34215"><IconCalendar className="h-3.5 w-3.5" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102646;1465:108158">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102646;1741:12185" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102646;1741:12186" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102646;1741:12187">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102646;1741:12188" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102646;1741:12189">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102646;1741:12190">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102647" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1465:108144">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1465:108145" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1465:108146" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102647;1465:108147">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1465:108148">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1465:108149" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1465:108150" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102647;1465:108151" data-name="provider_card_rating_container">
                          <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102647;2150:27809" data-name="icon">
                            <div className="flex shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102647;2150:27810"><IconStarSolid className="h-3 w-3" /></div>
                          </div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102647;1465:108154">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px]" data-node-id="I716:17277;669:102647;1465:108155" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[14px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102647;2150:34215"><IconCalendar className="h-3.5 w-3.5" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102647;1465:108158">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102647;1741:12185" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102647;1741:12186" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102647;1741:12187">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102647;1741:12188" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102647;1741:12189">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102647;1741:12190">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102648" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1465:108144">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1465:108145" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1465:108146" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102648;1465:108147">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1465:108148">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1465:108149" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1465:108150" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102648;1465:108151" data-name="provider_card_rating_container">
                          <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102648;2150:27809" data-name="icon">
                            <div className="flex shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102648;2150:27810"><IconStarSolid className="h-3 w-3" /></div>
                          </div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102648;1465:108154">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px]" data-node-id="I716:17277;669:102648;1465:108155" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[14px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102648;2150:34215"><IconCalendar className="h-3.5 w-3.5" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102648;1465:108158">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102648;1741:12185" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102648;1741:12186" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102648;1741:12187">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102648;1741:12188" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102648;1741:12189">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102648;1741:12190">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102649" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1465:108144">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1465:108145" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1465:108146" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102649;1465:108147">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1465:108148">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1465:108149" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1465:108150" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102649;1465:108151" data-name="provider_card_rating_container">
                          <div className="flex flex-col h-full items-center justify-center relative shrink-0" data-node-id="I716:17277;669:102649;2150:27809" data-name="icon">
                            <div className="flex shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102649;2150:27810"><IconStarSolid className="h-3 w-3" /></div>
                          </div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102649;1465:108154">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px]" data-node-id="I716:17277;669:102649;1465:108155" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[14px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102649;2150:34215"><IconCalendar className="h-3.5 w-3.5" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102649;1465:108158">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102649;1741:12185" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102649;1741:12186" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102649;1741:12187">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102649;1741:12188" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102649;1741:12189">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102649;1741:12190">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <ProviderCardContainer className="bg-[#67555e] flex flex-col h-[436px] items-start justify-center px-[24px] py-[24px] relative rounded-[32px] shrink-0 w-[327px]" property1="EndCard" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102651" data-name="mobile carousel">
            <div className="flex items-center justify-between relative shrink-0 w-full" data-node-id="I716:17277;669:102652" data-name="carousel_header_container">
              <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px relative" data-node-id="I716:17277;669:102653" data-name="carousel_title_container">
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
                  <div className="flex flex-[1_0_0] h-full items-center justify-center min-w-px relative" data-node-id="I716:17277;669:102654" data-name="carousel_text_title">
                    <div className="flex flex-[1_0_0] flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[color:#2c2b2a] text-[length:24px] tracking-[-0.25px]" data-node-id="I716:17277;669:102655">
                      <p className="leading-[29px]">In-person options near Brooklyn</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row items-center self-stretch">
                  <div
                    className="flex h-full items-center justify-center relative shrink-0 text-[#2c2b2a]"
                    data-node-id="I716:17277;669:102656"
                    data-name="carousel_clickin_icon"
                  >
                    <IconChevronRight className="h-[15px] w-[15px]" strokeWidth={2.25} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative -ml-[24px] w-[390px] max-w-none shrink-0 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-node-id="I716:17277;669:102661" data-name="carousel_h_cardstack_container">
              <div className="flex min-w-min gap-[12px] items-start px-6">
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102662" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProviderCardContainer2} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102662;1465:108243">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102662;1465:108244" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102662;1465:108245" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102662;1465:108246">
                        <p className="leading-[29px]">Alison Wundich, LCSW</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102662;1465:108247">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102662;1465:108248" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102662;1465:108249" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102662;1465:108250" data-name="provider_card_rating_container">
                          <div className="flex h-full shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102662;2150:33056"><IconStarSolid className="h-3 w-3" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102662;1465:108253">
                            <p className="leading-[18px]">3.5 (105)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="I716:17277;669:102662;1465:108254" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[20px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102662;2150:35831"><IconLocationArrow className="h-4 w-4" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102662;1465:108257">
                            <p className="leading-[18px]">2.5 miles away</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102662;1741:12311" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] font-['Manrope:Regular',sans-serif] font-normal gap-[4px] items-center leading-[0] min-w-px py-[4px] relative text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102662;1741:12312" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col justify-center relative shrink-0" data-node-id="I716:17277;669:102662;1741:12313">
                          <p className="leading-[18px]">Cognitive Behavioral Therapy</p>
                        </div>
                        <div className="flex flex-col justify-center relative shrink-0" data-node-id="I716:17277;669:102662;1741:12316">
                          <p className="leading-[18px]">+ 5 more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102663" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute inset-0 overflow-hidden rounded-[32px]">
                    <img alt="" className="absolute h-[119.85%] left-[-29.42%] max-w-none top-[-17.98%] w-[160.4%]" src={imgProviderCardContainer3} />
                  </div>
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102663;1465:108243">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102663;1465:108244" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102663;1465:108245" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102663;1465:108246">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102663;1465:108247">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102663;1465:108248" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102663;1465:108249" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102663;1465:108250" data-name="provider_card_rating_container">
                          <div className="flex h-full shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102663;2150:33056"><IconStarSolid className="h-3 w-3" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102663;1465:108253">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="I716:17277;669:102663;1465:108254" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[20px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102663;2150:35831"><IconUserGroup className="h-4 w-4" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102663;1465:108257">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102663;1741:12311" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102663;1741:12312" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102663;1741:12313">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102663;1741:12314" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102663;1741:12315">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102663;1741:12316">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102664" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102664;1465:108243">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102664;1465:108244" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102664;1465:108245" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102664;1465:108246">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102664;1465:108247">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102664;1465:108248" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102664;1465:108249" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102664;1465:108250" data-name="provider_card_rating_container">
                          <div className="flex h-full shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102664;2150:33056"><IconStarSolid className="h-3 w-3" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102664;1465:108253">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="I716:17277;669:102664;1465:108254" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[20px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102664;2150:35831"><IconUserGroup className="h-4 w-4" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102664;1465:108257">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102664;1741:12311" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102664;1741:12312" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102664;1741:12313">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102664;1741:12314" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102664;1741:12315">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102664;1741:12316">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102665" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102665;1465:108243">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102665;1465:108244" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102665;1465:108245" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102665;1465:108246">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102665;1465:108247">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102665;1465:108248" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102665;1465:108249" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102665;1465:108250" data-name="provider_card_rating_container">
                          <div className="flex h-full shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102665;2150:33056"><IconStarSolid className="h-3 w-3" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102665;1465:108253">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="I716:17277;669:102665;1465:108254" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[20px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102665;2150:35831"><IconUserGroup className="h-4 w-4" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102665;1465:108257">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102665;1741:12311" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102665;1741:12312" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102665;1741:12313">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102665;1741:12314" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102665;1741:12315">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102665;1741:12316">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102666" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102666;1465:108243">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102666;1465:108244" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102666;1465:108245" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102666;1465:108246">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102666;1465:108247">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102666;1465:108248" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102666;1465:108249" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102666;1465:108250" data-name="provider_card_rating_container">
                          <div className="flex h-full shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102666;2150:33056"><IconStarSolid className="h-3 w-3" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102666;1465:108253">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="I716:17277;669:102666;1465:108254" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[20px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102666;2150:35831"><IconUserGroup className="h-4 w-4" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102666;1465:108257">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102666;1741:12311" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102666;1741:12312" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102666;1741:12313">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102666;1741:12314" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102666;1741:12315">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102666;1741:12316">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-[436px] items-start justify-end p-[20px] relative rounded-[32px] shrink-0 w-[327px]" data-node-id="I716:17277;669:102667" data-name="provider_card_container">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgProperty1Default} />
                  <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] inset-0 rounded-[32px] to-[rgba(0,0,0,0.8)] via-[60%] via-[rgba(0,0,0,0)]" />
                </div>
                <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102667;1465:108243">
                  <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102667;1465:108244" data-name="provider_card_name_license">
                    <div className="flex flex-col items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102667;1465:108245" data-name="name">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:24px] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102667;1465:108246">
                        <p className="leading-[29px]">FirstName LastName, LicenseDesignation</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102667;1465:108247">
                    <div className="flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102667;1465:108248" data-name="provider_card_parent_detail_container">
                      <div className="flex h-[22px] items-start justify-between leading-[0] relative shrink-0 text-[color:white] tracking-[-0.3px] w-full" data-node-id="I716:17277;669:102667;1465:108249" data-name="provider_card_detail_container">
                        <div className="flex gap-[4px] h-full items-center relative shrink-0 w-[88px]" data-node-id="I716:17277;669:102667;1465:108250" data-name="provider_card_rating_container">
                          <div className="flex h-full shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102667;2150:33056"><IconStarSolid className="h-3 w-3" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102667;1465:108253">
                            <p className="leading-[18px]">5.0 (333)</p>
                          </div>
                        </div>
                        <div className="flex gap-[4px] h-full items-center relative shrink-0" data-node-id="I716:17277;669:102667;1465:108254" data-name="provider_card_next_avail_container">
                          <div className="flex h-full w-[20px] shrink-0 items-center justify-center text-white" data-node-id="I716:17277;669:102667;2150:35831"><IconUserGroup className="h-4 w-4" /></div>
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[length:16px] whitespace-nowrap" data-node-id="I716:17277;669:102667;1465:108257">
                            <p className="leading-[18px]">Available Fri, Mar 13</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start relative shrink-0 w-full" data-node-id="I716:17277;669:102667;1741:12311" data-name="provider_card_detail_container">
                      <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[4px] relative" data-node-id="I716:17277;669:102667;1741:12312" data-name="provider_card_next_avail_container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102667;1741:12313">
                          <p className="leading-[18px]">Speciality1</p>
                        </div>
                        <div className="relative shrink-0 size-[3px]" data-node-id="I716:17277;669:102667;1741:12314" data-name="divider">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDivider} />
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102667;1741:12315">
                          <p className="leading-[18px]">Speciality2</p>
                        </div>
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:white] text-[length:16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I716:17277;669:102667;1741:12316">
                          <p className="leading-[18px]">+ X more</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <ProviderCardContainer className="bg-[#67555e] flex flex-col h-[436px] items-start justify-center px-[24px] py-[24px] relative rounded-[32px] shrink-0 w-[327px]" property1="EndCard" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[36px] items-start relative shrink-0" data-node-id="I716:17277;669:107991">
            <div className="flex flex-col gap-[32px] items-start leading-[0] relative shrink-0 w-[342px]" data-node-id="I716:17277;669:107992" data-name="Promotional Section">
              <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[40px] text-[color:#2c2b2a] tracking-[-1px] w-full" data-node-id="I716:17277;669:107993">
                <p className="leading-[55px]">{`The right therapist for you is already on Grow `}</p>
              </div>
              <p className="font-[family-name:'Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[0px] text-[color:#696864] tracking-[0px] w-full whitespace-pre-wrap" data-node-id="I716:17277;669:107994">
                <span className="font-['Manrope:Regular',sans-serif] leading-[32px] text-[20px]">{`Get therapy and medication support in one place—virtual or in-person. No switching apps, no repeating your story. Just care that fits your life.  `}</span>
                <span className="decoration-solid font-['Manrope:Regular',sans-serif] font-normal leading-[32px] text-[#2c2b2a] text-[20px] underline">Learn more</span>
              </p>
            </div>
            <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-[342px]" data-node-id="I716:17277;669:107995" data-name="scratch">
              <div className="bg-[#67555e] flex flex-col gap-[24px] h-[178px] items-start justify-center p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="I716:17277;669:107996" data-name="mkt_value_prop_1">
                <div className="flex flex-col gap-[29px] items-start relative shrink-0 w-full" data-node-id="I716:17277;669:108006">
                  <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[color:white] w-full" data-node-id="I716:17277;669:108007">
                    <div className="flex flex-col justify-center relative shrink-0 text-[length:32px] tracking-[-1px] w-full" data-node-id="I716:17277;669:108008">
                      <p className="leading-[38px]">+1.2M</p>
                    </div>
                    <div className="flex flex-col justify-center relative shrink-0 text-[length:20px] tracking-[-0.25px] w-full" data-node-id="I716:17277;669:108009">
                      <p className="leading-[24px]">Clients served on the Grow platform</p>
                    </div>
                  </div>
                  <div className="flex gap-[8px] items-center relative shrink-0" data-node-id="I716:17277;669:108010" data-name="Moments Progress">
                    <div className="flex flex-col items-start pb-[6px] relative shrink-0" data-node-id="I716:17277;669:108011">
                      <div className="bg-[white] mb-[-6px] opacity-80 rounded-[4px] shrink-0 size-[6px]" data-node-id="I716:17277;669:108012" data-name="Fill" />
                      <div className="bg-[rgba(255,255,255,0.2)] h-[6px] mb-[-6px] rounded-[100px] shrink-0 w-[31px]" data-node-id="I716:17277;669:108013" data-name="Indicator 1" />
                    </div>
                    <div className="bg-[rgba(255,255,255,0.2)] rounded-[100px] shrink-0 size-[6px]" data-node-id="I716:17277;669:108014" data-name="Indicator 2" />
                    <div className="bg-[rgba(255,255,255,0.2)] rounded-[100px] shrink-0 size-[6px]" data-node-id="I716:17277;669:108015" data-name="Indicator 3" />
                  </div>
                </div>
              </div>
              <div className="bg-[#e9e6e0] flex flex-col items-start p-[24px] relative rounded-[36px] shrink-0 w-full" data-node-id="I716:17277;669:108016" data-name="Insurance value prop">
                <div className="flex flex-col gap-[32px] items-end relative shrink-0 w-full" data-node-id="I716:17277;669:108017">
                  <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full relative shrink-0 text-[color:#2c2b2a] text-[length:24px] tracking-[-0.25px] w-[min-content]" data-node-id="I716:17277;669:108018">
                    <p className="leading-[29px]">Sessions cost $21 on average with insurance</p>
                  </div>
                  <div className="bg-[#2c2b2a] flex gap-[4px] items-end justify-end px-[16px] py-[12px] relative rounded-[19998px] shrink-0" data-node-id="I716:17277;669:108019" data-name="Button">
                    <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[color:#fcfbfb] text-[length:14px] text-center tracking-[0px] whitespace-nowrap" data-node-id="I716:17277;669:108019;3012:10289">
                      <p className="leading-[16px]">Get your estimate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-0 left-1/2 opacity-[1] top-[824.51px] w-[342px]" data-node-id="I716:17277;669:102772" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine} />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute flex flex-col gap-[18px] items-center left-1/2 top-[715.29px] w-[390px]" data-node-id="I716:17277;669:102773" data-name="Container">
        <p className="font-[family-name:'Manrope:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[color:#696864] text-[length:14px] text-center tracking-[0px] w-full" data-node-id="I716:17277;669:102774">
          Sessions cost $21 on average with insurance
        </p>
        <div className="flex flex-col gap-[0px] items-center relative shrink-0 w-full" data-node-id="I716:17277;669:102775" data-name="Logo Section">
          <div className="flex gap-[4px] items-center opacity-80 px-[12px] relative shrink-0 w-full" data-node-id="I716:17277;669:102776" data-name="Top Row">
            <div className="flex flex-[1_0_0] gap-[4px] h-[26.218px] items-center justify-center min-w-px overflow-clip relative rounded-[3.277px]" data-node-id="I716:17277;669:102777" data-name="Button">
              <div className="h-[21.251px] relative shrink-0 w-[67.349px]" data-node-id="I716:17277;669:102779" data-name="unitedhealthcare-vector-logo-2021 1">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnitedhealthcareVectorLogo20211} />
              </div>
            </div>
            <div className="flex flex-[1_0_0] gap-[4px] h-[26.218px] items-center justify-center min-w-px overflow-clip relative rounded-[3.277px]" data-node-id="I716:17277;669:102781" data-name="Button">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I716:17277;669:102783" data-name="logo-bcbs-local-plan">
                <div className="col-1 h-[14.755px] ml-0 mt-0 relative row-1 w-[75.719px]" data-node-id="I716:17277;669:102784" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
                <div className="col-1 h-[3.729px] ml-[4.03px] mt-[17.57px] relative row-1 w-[71.688px]" data-node-id="I716:17277;669:102833" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                </div>
              </div>
            </div>
            <div className="flex flex-[1_0_0] gap-[4px] h-[26.218px] items-center justify-center min-w-px overflow-clip px-[8px] relative rounded-[3.277px]" data-node-id="I716:17277;669:102859" data-name="Button">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I716:17277;669:102861" data-name="Group">
                <div className="col-1 h-[13.109px] ml-0 mt-0 relative row-1 w-[48.79px]" data-node-id="I716:17277;669:102862" data-name="Logo">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
                </div>
              </div>
            </div>
            <div className="flex flex-col font-[family-name:'Manrope:Regular',sans-serif] font-normal h-full justify-center leading-[0] relative shrink-0 text-[color:#545350] text-[length:14px] text-center tracking-[0px] w-[72px]" data-node-id="I716:17277;669:102864">
              <p className="leading-[16px]">+ more</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}