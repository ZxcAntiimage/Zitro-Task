"use client"
import { Button, Chip } from '@mui/material'
import { FilterList as FilterIcon } from '@mui/icons-material'

interface TodoFiltersProps {
  filter: 'all' | 'completed' | 'active'
  theme: 'dark' | 'light'
  isMobile: boolean
  showFilters: boolean
  onFilterChange: (filter: 'all' | 'completed' | 'active') => void
  onToggleFilters: () => void
}

export default function TodoFilters({
  filter,
  theme,
  isMobile,
  showFilters,
  onFilterChange,
  onToggleFilters
}: TodoFiltersProps) {
  const filters = [
    { label: 'Все', value: 'all' as const },
    { label: 'Активные', value: 'active' as const },
    { label: 'Выполненные', value: 'completed' as const }
  ]

  if (isMobile) {
    return (
      <>
        <Button 
          variant="outlined"
          onClick={onToggleFilters}
          startIcon={<FilterIcon />}
          sx={{
            width: '100%',
            mb: 2,
            height: 36,
            fontSize: '0.875rem'
          }}
        >
          Фильтры ({filter === 'all' ? 'Все' : filter === 'active' ? 'Активные' : 'Выполненные'})
        </Button>
        
        {showFilters && (
          <div className="flex justify-center gap-2 mb-3 flex-wrap">
            {filters.map((item) => (
              <Chip 
                key={item.value}
                label={item.label}
                onClick={() => onFilterChange(item.value)}
                sx={{
                  bgcolor: filter === item.value ? (theme === 'dark' ? '#ffffff' : '#000000') : 'transparent',
                  color: filter === item.value ? (theme === 'dark' ? '#000000' : '#ffffff') : (theme === 'dark' ? '#ffffff' : '#000000'),
                  border: filter === item.value ? 'none' : `1px solid ${theme === 'dark' ? '#6b7280' : '#d1d5db'}`,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  height: 28,
                  '&:hover': {
                    bgcolor: filter === item.value ? undefined : (theme === 'dark' ? '#4b5563' : '#f3f4f6')
                  }
                }}
              />
            ))}
          </div>
        )}
      </>
    )
  }

  return (
    <div className="flex justify-center mb-4 gap-2 flex-wrap">
      {filters.map((item) => (
        <Chip 
          key={item.value}
          label={item.label}
          onClick={() => onFilterChange(item.value)}
          sx={{
            bgcolor: filter === item.value ? (theme === 'dark' ? '#ffffff' : '#000000') : 'transparent',
            color: filter === item.value ? (theme === 'dark' ? '#000000' : '#ffffff') : (theme === 'dark' ? '#ffffff' : '#000000'),
            border: filter === item.value ? 'none' : `1px solid ${theme === 'dark' ? '#6b7280' : '#d1d5db'}`,
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '0.875rem',
            height: 32,
            '&:hover': {
              bgcolor: filter === item.value ? undefined : (theme === 'dark' ? '#4b5563' : '#f3f4f6')
            }
          }}
        />
      ))}
    </div>
  )
}