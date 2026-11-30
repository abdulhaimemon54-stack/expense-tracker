import Icon from './Icon'

export default function PageHeader({
  title = "Personal Expense Tracker",
  description = "Manage your money, track your expenses",
}) {
  return (
    <header className="mb-4 flex items-start justify-between gap-5 px-0.5 sm:mb-5">
      <div>
        <p className="mb-0.5 text-[9px] font-bold tracking-[1.25px] text-[#7381a5] sm:text-[10px]">YOUR MONEY, IN FOCUS</p>
        <h1 className="max-w-72.5 text-[clamp(23px,7vw,30px)] leading-tight font-bold tracking-[-0.8px] text-[#121e3d] sm:max-w-none sm:text-[clamp(24px,2.8vw,36px)] sm:tracking-[-1.15px]">
          {title}
        </h1>
        <p className="mt-1 text-[13px] text-[#657393] sm:text-[15px]">
          {description}
        </p>
      </div>
      <button className="grid size-9.75 shrink-0 place-items-center rounded-full bg-[#e2e8ff] text-[#374b81] sm:size-11.5" type="button" aria-label="User profile">
        <Icon name="user" size={22} />
      </button>
    </header>
  )
}
