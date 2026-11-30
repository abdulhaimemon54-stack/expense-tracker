import { useContext } from 'react'
import ExpenseContext from '../Context/ExpenseContext'
import Icon from './Icon'

const categoryTones = {
  rose: 'bg-[#ffebee] text-[#ef5c66]',
  violet: 'bg-[#f2e8ff] text-[#972eeb]',
  blue: 'bg-[#e5eeff] text-[#2860df]',
  orange: 'bg-[#fff1e0] text-[#f28a2f]',
  green: 'bg-[#e1faec] text-[#0e9a6d]',
}

export default function Categories() {
  const { categories } = useContext(ExpenseContext)

  return (
    <section className="min-w-0 rounded-[14px] border border-[#e8ecf7] bg-white/90 p-3.5 shadow-[0_4px_12px_rgba(54,74,137,0.055)] sm:min-h-62.5 sm:p-4.25">
      <div className="flex items-center gap-2.5">
        <Icon className="shrink-0 text-[#3863f2]" name="tag" />
        <h2 className="text-base font-bold tracking-[-0.35px] text-[#18264a] sm:text-lg">Categories</h2>
      </div>
      <div className="mt-3.5 grid grid-cols-3 gap-2.5 sm:mt-4.5">
        {categories.map(({ name, icon, tone }) => (
          <div className={`flex min-h-18.75 flex-col items-center justify-center gap-1.75 rounded-xl sm:min-h-20.5 ${categoryTones[tone]}`} key={name}>
            <Icon name={icon} size={25} />
            <span className="text-[11px] font-medium text-[#1c2948]">{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
