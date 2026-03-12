'use client'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from '@/components/ui/pagination'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface ListPaginationProps {
  currentPage: number
  onPageChange: (page: number) => void
  /** Si se pasa, se muestran números de página (estilo local). Si no, solo Anterior/Siguiente (estilo SWAPI). */
  totalPages?: number
  hasPrev?: boolean
  hasNext?: boolean
  textPrevious?: string
  textNext?: string
}

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 4) return [1, 2, 3, 4, 5, 'ellipsis', total]
  if (current >= total - 3) return [1, 'ellipsis', total - 4, total - 3, total - 2, total - 1, total]
  return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', total]
}

export function ListPagination({
  currentPage,
  onPageChange,
  totalPages,
  hasPrev = totalPages != null ? currentPage > 1 : false,
  hasNext = totalPages != null ? currentPage < (totalPages ?? 0) : false,
  textPrevious = 'Anterior',
  textNext = 'Siguiente',
}: ListPaginationProps) {
  const goTo = (page: number) => () => onPageChange(page)

  return (
    <Pagination className="my-4">
      <PaginationContent>
        <PaginationItem>
          <button
            type="button"
            onClick={goTo(currentPage - 1)}
            disabled={!hasPrev}
            aria-label={textPrevious}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'default' }),
              'gap-1 px-2.5 sm:pl-2.5 inline-flex items-center',
              !hasPrev && 'pointer-events-none opacity-50'
            )}
          >
            <span className="hidden sm:block">{textPrevious}</span>
          </button>
        </PaginationItem>

        {totalPages != null && totalPages > 1 && getPageNumbers(currentPage, totalPages).map((p, i) =>
          p === 'ellipsis' ? (
            <PaginationItem key={`ellipsis-${i}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={p}>
              <button
                type="button"
                onClick={goTo(p)}
                aria-current={currentPage === p ? 'page' : undefined}
                className={cn(
                  buttonVariants({ variant: currentPage === p ? 'outline' : 'ghost', size: 'icon' }),
                  'cursor-pointer'
                )}
              >
                {p}
              </button>
            </PaginationItem>
          )
        )}

        <PaginationItem>
          <button
            type="button"
            onClick={goTo(currentPage + 1)}
            disabled={!hasNext}
            aria-label={textNext}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'default' }),
              'gap-1 px-2.5 sm:pr-2.5 inline-flex items-center',
              !hasNext && 'pointer-events-none opacity-50'
            )}
          >
            <span className="hidden sm:block">{textNext}</span>
          </button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
