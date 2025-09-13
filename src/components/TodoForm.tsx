"use client"
import { Button, FormControl, FormLabel, Input, TextField } from '@mui/material'
import { Add as AddIcon, Clear as ClearIcon } from '@mui/icons-material'

interface TodoFormProps {
  title: string
  content: string
  theme: 'dark' | 'light'
  isMobile: boolean
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
  onAdd: () => void
  onClear: () => void
}

export default function TodoForm({
  title,
  content,
  theme,
  isMobile,
  onTitleChange,
  onContentChange,
  onAdd,
  onClear
}: TodoFormProps) {
  return (
    <div className="mb-4">
      <FormControl fullWidth sx={{ mb: 2 }}>
        <FormLabel sx={{ 
          color: theme === 'dark' ? '#ffffff' : '#000000',
          fontWeight: 600,
          mb: 1,
          fontSize: isMobile ? '0.875rem' : '1rem'
        }}>
          Заголовок
        </FormLabel>
        <Input 
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          sx={{
            border: theme === 'dark' ? '1px solid #4b5563' : '1px solid #d1d5db',
            px: 2,
            py: 1.2,
            borderRadius: 1.5,
            bgcolor: theme === 'dark' ? '#4b5563' : '#f9fafb',
            color: theme === 'dark' ? '#ffffff' : '#000000',
            '&:before, &:after': { display: 'none' },
            fontSize: isMobile ? '0.875rem' : '1rem'
          }}
          placeholder="Введите заголовок"
        />
      </FormControl>
      
      <FormControl fullWidth sx={{ mb: 3 }}>
        <FormLabel sx={{ 
          color: theme === 'dark' ? '#ffffff' : '#000000',
          fontWeight: 600,
          mb: 1,
          fontSize: isMobile ? '0.875rem' : '1rem'
        }}>
          Описание (Markdown)
        </FormLabel>
        <TextField 
          rows={2}
          multiline 
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="## Заголовок\n**Жирный текст**\n*Курсив*"
          sx={{
            bgcolor: theme === 'dark' ? '#4b5563' : '#f9fafb',
            borderRadius: 1.5,
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: theme === 'dark' ? '#4b5563' : '#d1d5db',
                borderRadius: 1.5
              },
              '&:hover fieldset': {
                borderColor: theme === 'dark' ? '#6b7280' : '#9ca3af'
              },
              '&.Mui-focused fieldset': {
                borderColor: theme === 'dark' ? '#ffffff' : '#000000',
                borderWidth: 1
              }
            },
            '& .MuiInputBase-input': {
              color: theme === 'dark' ? '#ffffff' : '#000000',
              fontSize: isMobile ? '0.875rem' : '1rem',
              py: 1
            }
          }}
        />
      </FormControl>
      
      <div className='flex flex-col gap-2'>
        <Button 
          variant='contained' 
          onClick={onAdd}
          startIcon={<AddIcon />}
          sx={{
            height: 40,
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 1.5,
            fontWeight: 600,
            fontSize: isMobile ? '0.875rem' : '1rem',
            '&:hover': {
              bgcolor: '#374151'
            }
          }}
        >
          Добавить
        </Button>
        <Button 
          variant='outlined' 
          onClick={onClear}
          startIcon={<ClearIcon />}
          sx={{
            height: 40,
            borderColor: theme === 'dark' ? '#6b7280' : '#d1d5db',
            color: theme === 'dark' ? '#ffffff' : '#000000',
            borderRadius: 1.5,
            fontWeight: 600,
            fontSize: isMobile ? '0.875rem' : '1rem',
            '&:hover': {
              borderColor: theme === 'dark' ? '#ffffff' : '#000000',
              bgcolor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
            }
          }}
        >
          Очистить
        </Button>
      </div>
    </div>
  )
}