"use client"
import { Card, Typography, IconButton } from '@mui/material'
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon, 
  Visibility as ViewIcon,
  CheckCircle as CheckCircleIcon,
  CircleOutlined as CircleOutlinedIcon
} from '@mui/icons-material'
import { TodoItem } from './Todo'

interface TodoListProps {
  todos: TodoItem[]
  theme: 'dark' | 'light'
  isMobile: boolean
  onToggleComplete: (id: string) => void
  onView: (todo: TodoItem) => void
  onEdit: (todo: TodoItem) => void
  onDelete: (id: string) => void
}

export default function TodoList({
  todos,
  theme,
  isMobile,
  onToggleComplete,
  onView,
  onEdit,
  onDelete
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="col-span-full">
        <Typography variant="body2" sx={{ 
          textAlign: 'center', 
          py: 3,
          color: theme === 'dark' ? '#9ca3af' : '#6b7280',
          fontSize: isMobile ? '0.875rem' : '1rem'
        }}>
          Задачи отсутствуют
        </Typography>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {todos.map(todo => (
        <Card 
          key={todo.id} 
          sx={{ 
            p: 1.5, 
            bgcolor: todo.backgroundColor,
            display: 'flex',
            flexDirection: 'column',
            border: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
            borderRadius: 1.5,
            transition: 'all 0.2s',
            minHeight: '90px',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme === 'dark' ? '0 4px 6px rgba(0,0,0,0.3)' : '0 4px 6px rgba(0,0,0,0.1)'
            }
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <IconButton 
              onClick={() => onToggleComplete(todo.id)}
              size="small"
              sx={{ p: 0.5 }}
            >
              {todo.completed ? 
                <CheckCircleIcon fontSize="small" color="success" /> : 
                <CircleOutlinedIcon fontSize="small" sx={{ 
                  color: theme === 'dark' ? '#9ca3af' : '#6b7280' 
                }} />
              }
            </IconButton>
            <div className="flex gap-0.5">
              <IconButton 
                onClick={() => onView(todo)}
                size="small"
                sx={{ 
                  color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                  p: 0.5,
                  '&:hover': { color: '#3b82f6' }
                }}
              >
                <ViewIcon fontSize="small" />
              </IconButton>
              <IconButton 
                onClick={() => onEdit(todo)}
                size="small"
                sx={{ 
                  color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                  p: 0.5,
                  '&:hover': { color: '#10b981' }
                }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
              <IconButton 
                onClick={() => onDelete(todo.id)}
                size="small"
                sx={{ 
                  color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                  p: 0.5,
                  '&:hover': { color: '#ef4444' }
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </div>
          </div>
          
          <Typography 
            variant="body2" 
            sx={{ 
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.titleColor,
              flex: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              fontSize: isMobile ? '0.875rem' : '1rem',
              lineHeight: 1.3,
              mb: 0.5
            }}
          >
            {todo.title}
          </Typography>
          
          <Typography variant="caption" sx={{ 
            color: theme === 'dark' ? '#9ca3af' : '#6b7280',
            fontSize: '0.7rem'
          }}>
            {new Date(todo.createdAt).toLocaleDateString()}
          </Typography>
        </Card>
      ))}
    </div>
  )
}