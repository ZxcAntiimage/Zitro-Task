"use client"
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import { TodoItem } from './Todo'

interface TodoViewDialogProps {
  todo: TodoItem | null
  theme: 'dark' | 'light'
  isMobile: boolean
  onClose: () => void
}

export default function TodoViewDialog({ todo, theme, isMobile, onClose }: TodoViewDialogProps) {
  if (!todo) return null

  const formatContentWithLineBreaks = (text: string) => {
    return text.replace(/\n/g, '  \n')
  }

  return (
    <Dialog 
      open={!!todo} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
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
        color: todo.titleColor,
        fontWeight: 700,
        borderBottom: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
        fontSize: isMobile ? '1.1rem' : '1.5rem',
        py: 2,
        px: 3
      }}>
        {todo.title}
      </DialogTitle>
      <DialogContent sx={{ py: 2, px: 3 }}>
        <div className={`prose max-w-none ${theme === 'dark' ? 'prose-invert' : ''}`}>
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]} 
            rehypePlugins={[rehypeHighlight]}
          >
            {formatContentWithLineBreaks(todo.content)}
          </ReactMarkdown>
        </div>
        <Typography variant="caption" display="block" sx={{ 
          mt: 2,
          color: theme === 'dark' ? '#9ca3af' : '#6b7280',
          fontSize: '0.75rem'
        }}>
          Создано: {new Date(todo.createdAt).toLocaleString()}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ 
        borderTop: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
        py: 1.5,
        px: 3
      }}>
        <Button 
          onClick={onClose}
          sx={{
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 1.5,
            px: 2,
            fontSize: isMobile ? '0.875rem' : '1rem',
            '&:hover': {
              bgcolor: '#374151'
            }
          }}
        >
          Закрыть
        </Button>
      </DialogActions>
    </Dialog>
  )
}