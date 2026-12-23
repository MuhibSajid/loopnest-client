'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export type Column<T> = {
  key: string
  header: string
  sortable?: boolean
  sortValue?: (row: T) => string | number
  cell: (row: T) => ReactNode
  className?: string
  headClassName?: string
}

export type TableFilter<T> = {
  key: string
  label: string
  options: { value: string; label: string }[]
  match: (row: T, value: string) => boolean
}

export function DataTable<T>({
  data,
  columns,
  getRowId,
  searchable = true,
  searchPlaceholder = 'Search…',
  searchText,
  filters = [],
  pageSize = 6,
  emptyState,
  renderMobileCard,
  toolbarExtra,
  initialSort,
  onRowClick,
  className,
}: {
  data: T[]
  columns: Column<T>[]
  getRowId: (row: T) => string
  searchable?: boolean
  searchPlaceholder?: string
  searchText?: (row: T) => string
  filters?: TableFilter<T>[]
  pageSize?: number
  emptyState?: ReactNode
  renderMobileCard?: (row: T) => ReactNode
  toolbarExtra?: ReactNode
  initialSort?: { key: string; dir: 'asc' | 'desc' }
  onRowClick?: (row: T) => void
  className?: string
}) {
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(filters.map((f) => [f.key, 'all']))
  )
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' } | null>(initialSort ?? null)
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let rows = data
    if (q && searchText) {
      rows = rows.filter((row) => searchText(row).toLowerCase().includes(q))
    }
    for (const filter of filters) {
      const value = filterValues[filter.key]
      if (value && value !== 'all') {
        rows = rows.filter((row) => filter.match(row, value))
      }
    }
    if (sort) {
      const column = columns.find((c) => c.key === sort.key)
      if (column?.sortValue) {
        rows = [...rows].sort((a, b) => {
          const av = column.sortValue!(a)
          const bv = column.sortValue!(b)
          const result = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv))
          return sort.dir === 'asc' ? result : -result
        })
      }
    }
    return rows
  }, [data, query, searchText, filters, filterValues, sort, columns])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * pageSize
  const rows = filtered.slice(start, start + pageSize)

  const toggleSort = (key: string) => {
    setPage(1)
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' }
      if (prev.dir === 'asc') return { key, dir: 'desc' }
      return null
    })
  }

  const hasToolbar = searchable || filters.length > 0 || toolbarExtra

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {hasToolbar && (
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {searchable && (
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage(1)
                }}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="h-9 rounded-xl bg-card pl-9"
              />
            </div>
          )}
          {filters.map((filter) => (
            <Select
              key={filter.key}
              items={filter.options}
              value={filterValues[filter.key]}
              onValueChange={(value) => {
                setFilterValues((prev) => ({ ...prev, [filter.key]: (value as string) ?? 'all' }))
                setPage(1)
              }}
            >
              <SelectTrigger className="h-9 w-full rounded-xl bg-card sm:w-44" aria-label={filter.label}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {filter.options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          ))}
          {toolbarExtra && <div className="sm:ml-auto">{toolbarExtra}</div>}
        </div>
      )}

      {rows.length === 0 ? (
        emptyState ?? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            No results match your search.
          </div>
        )
      ) : (
        <>
          {renderMobileCard && (
            <div className="flex flex-col gap-3 md:hidden">
              {rows.map((row) => (
                <div key={getRowId(row)}>{renderMobileCard(row)}</div>
              ))}
            </div>
          )}
          <div
            className={cn(
              'overflow-x-auto rounded-2xl border border-border/70 bg-card',
              renderMobileCard && 'hidden md:block'
            )}
          >
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  {columns.map((column) => (
                    <TableHead key={column.key} className={cn('h-11 px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase', column.headClassName)}>
                      {column.sortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(column.key)}
                          className="inline-flex items-center gap-1.5 rounded-md text-left transition-colors hover:text-foreground"
                        >
                          {column.header}
                          {sort?.key === column.key ? (
                            sort.dir === 'asc' ? (
                              <ArrowUp className="size-3.5" aria-hidden="true" />
                            ) : (
                              <ArrowDown className="size-3.5" aria-hidden="true" />
                            )
                          ) : (
                            <ArrowUpDown className="size-3.5 opacity-50" aria-hidden="true" />
                          )}
                        </button>
                      ) : (
                        column.header
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={getRowId(row)}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn('border-border/60', onRowClick && 'cursor-pointer')}
                  >
                    {columns.map((column) => (
                      <TableCell key={column.key} className={cn('px-3 py-3.5 align-middle', column.className)}>
                        {column.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {filtered.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{start + 1}</span>–
            <span className="font-semibold text-foreground">{Math.min(start + pageSize, filtered.length)}</span> of{' '}
            <span className="font-semibold text-foreground">{filtered.length}</span>
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft />
            </Button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <Button
                key={i}
                variant={currentPage === i + 1 ? 'default' : 'ghost'}
                size="icon-sm"
                aria-label={`Page ${i + 1}`}
                aria-current={currentPage === i + 1 ? 'page' : undefined}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
