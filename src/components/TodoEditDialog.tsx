"use client"
import { useState, useEffect } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material'
import { TodoItem } from './Todo'

interface TodoEditDialogProps {
  todo: TodoItem | null
  theme: 'dark' | 'light'
  isMobile: boolean
  onSave: (backgroundColor: string, titleColor: string) => void
  onClose: () => void
}

const colorOptions = [
  { name: 'Красный', value: '#ffebee' },
  { name: 'Синий', value: '#e3f2fd' },
  { name: 'Зеленый', value: '#e8f5e8' },
  { name: 'Желтый', value: '#fffde7' },
  { name: 'Фиолетовый', value: '#f3e5f5' },
  { name: 'Серый', value: '#f5f5f5' },
]

const textColorOptions = [
  { name: 'Черный', value: '#000000' },
  { name: 'Красный', value: '#d32f2f' },
  { name: 'Синий', value: '#1976d2' },
  { name: 'Зеленый', value: '#388e3c' },
  { name: 'Фиолетовый', value: '#7b1fa2' },
]

export default function TodoEditDialog({ todo, theme, isMobile, onSave, onClose }: TodoEditDialogProps) {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff')
  const [titleColor, setTitleColor] = useState('#000000')

  useEffect(() => {
    if (todo) {
      setBackgroundColor(todo.backgroundColor)
      setTitleColor(todo.titleColor)
    }
  }, [todo])

  if (!todo) return null

  return (
    <Dialog 
      open={!!todo} 
      onClose={onClose}
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          bgcolor: theme === 'dark' ? '#374151' : '#ffffff',
          border: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
          borderRadius: { xs: 0, sm: 2 },
          m: { xs: 0, sm: 2 }
        }
      }}
    >
      <DialogTitle sx={{ 
        fontWeight: 700,
        borderBottom: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
        color: theme === 'dark' ? '#ffffff' : '#000000',
        fontSize: isMobile ? '1.1rem' : '1.5rem',
        py: 2,
        px: 3
      }}>
        Настройка внешнего вида
      </DialogTitle>
      <DialogContent sx={{ py: 2, px: 3 }}>
        <Box sx={{ mt: 1 }}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel sx={{ 
              color: theme === 'dark' ? '#ffffff' : '#000000',
              fontSize: isMobile ? '0.875rem' : '1rem'
            }}>
              Цвет фона
            </InputLabel>
            <Select
              value={backgroundColor}
              label="Цвет фона"
              onChange={(e) => setBackgroundColor(e.target.value)}
              sx={{
                color: theme === 'dark' ? '#ffffff' : '#000000',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: theme === 'dark' ? '#4b5563' : '#d1d5db'
                },
                '& .MuiSvgIcon-root': {
                  color: theme === 'dark' ? '#ffffff' : '#000000'
                }
              }}
            >
              {colorOptions.map(color => (
                <MenuItem key={color.value} value={color.value}>
                  <div className="flex items-center">
                    <div 
                      className="w-6 h-6 mr-3 rounded border border-gray-300" 
                      style={{ backgroundColor: color.value }}
                    />
                    <span style={{ 
                      color: theme === 'dark' ? '#ffffff' : '#000000' 
                    }}>
                      {color.name}
                    </span>
                  </div>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl fullWidth>
            <InputLabel sx={{ 
              color: theme === 'dark' ? '#ffffff' : '#000000',
              fontSize: isMobile ? '0.875rem' : '1rem'
            }}>
              Цвет заголовка
            </InputLabel>
            <Select
              value={titleColor}
              label="Цвет заголовка"
              onChange={(e) => setTitleColor(e.target.value)}
              sx={{
                color: theme === 'dark' ? '#ffffff' : '#000000',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: theme === 'dark' ? '#4b5563' : '#d1d5db'
                },
                '& .MuiSvgIcon-root': {
                  color: theme === 'dark' ? '#ffffff' : '#000000'
                }
              }}
            >
              {textColorOptions.map(color => (
                <MenuItem key={color.value} value={color.value}>
                  <div className="flex items-center">
                    <div 
                      className="w-6 h-6 mr-3 rounded border border-gray-300" 
                      style={{ backgroundColor: color.value }}
                    />
                    <span style={{ 
                      color: theme === 'dark' ? '#ffffff' : '#000000' 
                    }}>
                      {color.name}
                    </span>
                  </div>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions sx={{ 
        borderTop: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
        py: 1.5,
        px: 3
      }}>
        <Button 
          onClick={onClose}
          sx={{
            borderColor: theme === 'dark' ? '#6b7280' : '#d1d5db',
            color: theme === 'dark' ? '#ffffff' : '#000000',
            borderRadius: 1.5,
            mr: 1,
            fontSize: isMobile ? '0.875rem' : '1rem'
          }}
          variant="outlined"
        >
          Отмена
        </Button>
        <Button 
          onClick={() => onSave(backgroundColor, titleColor)}
          sx={{
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 1.5,
            fontSize: isMobile ? '0.875rem' : '1rem',
            '&:hover': {
              bgcolor: '#374151'
            }
          }}
        >
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}