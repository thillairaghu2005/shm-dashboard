interface Option<T extends string> {
  value: T
  label: string
}

export function SelectOptions<T extends string>({ options }: { options: Option<T>[] }) {
  return (
    <>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </>
  )
}
