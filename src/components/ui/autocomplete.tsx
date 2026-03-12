'use client'

import * as React from 'react'
import { ChevronDownIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'

export interface AutocompleteOption {
  id: number
  label: string
}

export interface AutocompleteProps {
  /** Single-select: controlled value. Omit in "add" mode (multi-select). */
  value?: number | null | undefined
  /** Single-select: called when user selects an option. Omit in "add" mode. */
  onChange?: (id: number | null) => void
  /** Multi-select "add" mode: called when user selects an option to add to list */
  onAdd?: (option: AutocompleteOption) => void
  fetchOptions: (query: string) => Promise<AutocompleteOption[]>
  placeholder?: string
  /** Label to show when value is set (e.g. when editing) — single-select only */
  displayLabel?: string | null
  disabled?: boolean
  /** Allow clearing selection (e.g. "Ninguna" for optional field) */
  allowClear?: boolean
  className?: string
  /** Optional label for the "clear" option when allowClear is true */
  clearLabel?: string
  /** In add mode: exclude these ids from the options list (e.g. already selected) */
  excludeIds?: number[]
}

const DEBOUNCE_MS = 300

export function Autocomplete({
  value,
  onChange,
  onAdd,
  fetchOptions,
  placeholder = 'Buscar...',
  displayLabel,
  disabled = false,
  allowClear = false,
  className,
  clearLabel = 'Ninguna',
  excludeIds = [],
}: AutocompleteProps) {
  const isAddMode = typeof onAdd === 'function'
  const [inputValue, setInputValue] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [options, setOptions] = React.useState<AutocompleteOption[]>([])
  const [loading, setLoading] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastQueryRef = React.useRef<string | null>(null)

  const selectedLabel = !isAddMode && value != null && value > 0 ? displayLabel ?? inputValue : null

  React.useEffect(() => {
    if (isAddMode) return
    if (value != null && value > 0 && displayLabel) {
      setInputValue(displayLabel)
    } else if (!open) {
      setInputValue(selectedLabel ?? '')
    }
  }, [isAddMode, value, displayLabel, open, selectedLabel])

  React.useEffect(() => {
    if (!open) return
    const query = inputValue.trim()
    if (query === lastQueryRef.current) return
    lastQueryRef.current = query

    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null
      setLoading(true)
      fetchOptions(query)
        .then((list) => {
          const filtered = excludeIds.length ? list.filter((o) => !excludeIds.includes(o.id)) : list
          setOptions(filtered)
        })
        .catch(() => setOptions([]))
        .finally(() => setLoading(false))
    }, DEBOUNCE_MS)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [open, inputValue, fetchOptions, excludeIds])

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleFocus = () => {
    setOpen(true)
    if (!inputValue.trim()) {
      fetchOptions('').then(setOptions).catch(() => setOptions([]))
    }
  }

  const handleSelect = (option: AutocompleteOption) => {
    if (isAddMode && onAdd) {
      onAdd(option)
      setInputValue('')
      setOpen(true)
    } else if (onChange) {
      onChange(option.id)
      setInputValue(option.label)
      setOpen(false)
    }
  }

  const handleClear = () => {
    if (onChange) {
      onChange(null!)
      setInputValue('')
      setOpen(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value
    setInputValue(v)
    setOpen(true)
  }

  const showClearOption = !isAddMode && allowClear && open

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <div className="relative">
        <Input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls="autocomplete-listbox"
          id="autocomplete-input"
          className="pr-8"
        />
        <ChevronDownIcon className="absolute right-2 top-1/2 size-4 -translate-y-1/2 pointer-events-none text-muted-foreground" />
      </div>
      {open && (
        <ul
          id="autocomplete-listbox"
          role="listbox"
          className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md py-1"
        >
          {showClearOption && (
            <li
              role="option"
              aria-selected={value == null}
              className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
              onMouseDown={(e) => { e.preventDefault(); handleClear() }}
            >
              {clearLabel}
            </li>
          )}
          {loading ? (
            <li className="px-2 py-2 text-sm text-muted-foreground">Cargando...</li>
          ) : options.length === 0 ? (
            <li className="px-2 py-2 text-sm text-muted-foreground">Sin resultados</li>
          ) : (
            options.map((opt) => (
              <li
                key={opt.id}
                role="option"
                aria-selected={!isAddMode && value === opt.id}
                className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
                onMouseDown={(e) => { e.preventDefault(); handleSelect(opt) }}
              >
                {opt.label}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
