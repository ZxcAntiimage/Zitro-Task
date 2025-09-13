"use client"
import React, { useState } from 'react'
import { useAtom } from 'jotai'
import { 
  Card, 
  Typography,
  IconButton,
  AppBar,
  Toolbar,
  useMediaQuery,
  useTheme as useMuiTheme
} from '@mui/material'
import { 
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon
} from '@mui/icons-material'
import { atomWithStorage } from 'jotai/utils'
import { useTheme } from '@/context/Theme'
import TodoForm from './TodoForm'
import TodoFilters from './TodoFilters'
import TodoList from './TodoList'
import TodoViewDialog from './TodoViewDialog'
import TodoEditDialog from './TodoEditDialog'

export interface TodoItem {
  id: string
  title: string
  content: string
  completed: boolean
  backgroundColor: string
  titleColor: string
  createdAt: Date
}

const todosAtom = atomWithStorage<TodoItem[]>('todos', [])
const filterAtom = atomWithStorage<'all' | 'completed' | 'active'>('todoFilter', 'all')

export default function Todo() {
  const { theme, toggleTheme } = useTheme()
  const muiTheme = useMuiTheme()
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'))
  const [todos, setTodos] = useAtom(todosAtom)
  const [filter, setFilter] = useAtom(filterAtom)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingTodo, setEditingTodo] = useState<TodoItem | null>(null)
  const [viewingTodo, setViewingTodo] = useState<TodoItem | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const addTodo = () => {
    if (!title.trim()) return
    
    const formattedContent = content.replace(/\n/g, '  \n')
    
    const newTodo: TodoItem = {
      id: Date.now().toString(),
      title,
      content: formattedContent,
      completed: false,
      backgroundColor: '#ffffff',
      titleColor: '#000000',
      createdAt: new Date()
    }
    
    setTodos([...todos, newTodo])
    setTitle('')
    setContent('')
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleComplete = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const openEditDialog = (todo: TodoItem) => {
    setEditingTodo(todo)
  }

  const saveEdit = (backgroundColor: string, titleColor: string) => {
    if (!editingTodo) return
    
    setTodos(todos.map(todo => 
      todo.id === editingTodo.id 
        ? { ...todo, backgroundColor, titleColor }
        : todo
    ))
    
    setEditingTodo(null)
  }

  const clearForm = () => {
    setTitle('')
    setContent('')
  }

  const handleFilterChange = (newFilter: 'all' | 'completed' | 'active') => {
    setFilter(newFilter)
    setShowFilters(false)
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'active') return !todo.completed
    return true
  })

  return (
    <div className={`w-full min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <AppBar position="static" elevation={0} sx={{ 
        bgcolor: theme === 'dark' ? '#1f2937' : '#ffffff',
        borderBottom: theme === 'dark' ? '1px solid #374151' : '1px solid #e5e7eb'
      }}>
        <Toolbar className="flex justify-between px-3">
          <Typography variant="h6" sx={{ 
            fontWeight: 700,
            color: theme === 'dark' ? '#ffffff' : '#000000',
            fontSize: isMobile ? '1.1rem' : '1.25rem'
          }}>
            Zitro Tasks
          </Typography>
          <IconButton onClick={toggleTheme} sx={{ 
            color: theme === 'dark' ? '#ffffff' : '#000000',
            p: 1
          }}>
            {theme === 'dark' ? <LightIcon fontSize={isMobile ? "small" : "medium"} /> : <DarkIcon fontSize={isMobile ? "small" : "medium"} />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <div className="w-full px-3 py-3">
        <Card sx={{
          p: { xs: 2, sm: 3 },
          mx: 'auto',
          maxWidth: '1200px',
          bgcolor: theme === 'dark' ? '#374151' : '#ffffff',
          border: theme === 'dark' ? '1px solid #4b5563' : '1px solid #e5e7eb',
          boxShadow: 'none',
          minHeight: 'calc(100vh - 80px)'
        }}>
          {/* Заголовок */}
          <div className="text-center mb-4">
            <Typography variant="h6" sx={{ 
              fontWeight: 700, 
              mb: 0.5,
              color: theme === 'dark' ? '#ffffff' : '#000000',
              fontSize: isMobile ? '1.1rem' : '1.5rem'
            }}>
              Создать задачу
            </Typography>
            <Typography variant="caption" sx={{ 
              color: theme === 'dark' ? '#9ca3af' : '#6b7280',
            }}>
              Добавьте новую задачу с поддержкой Markdown
            </Typography>
          </div>

          {/* Форма ввода */}
          <TodoForm
            title={title}
            content={content}
            theme={theme as 'dark' | 'light'}
            isMobile={isMobile}
            onTitleChange={setTitle}
            onContentChange={setContent}
            onAdd={addTodo}
            onClear={clearForm}
          />
          
          {/* Фильтры */}
          <TodoFilters
            filter={filter}
            theme={theme as 'dark' | 'light'}
            isMobile={isMobile}
            showFilters={showFilters}
            onFilterChange={handleFilterChange}
            onToggleFilters={() => setShowFilters(!showFilters)}
          />
          
          {/* Список задач */}
          <TodoList
            todos={filteredTodos}
            theme={theme as 'dark' | 'light'}
            isMobile={isMobile}
            onToggleComplete={toggleComplete}
            onView={setViewingTodo}
            onEdit={openEditDialog}
            onDelete={deleteTodo}
          />
        </Card>
      </div>
      
      {/* Диалоги */}
      <TodoViewDialog
        todo={viewingTodo}
        theme={theme as 'dark' | 'light'}
        isMobile={isMobile}
        onClose={() => setViewingTodo(null)}
      />
      
      <TodoEditDialog
        todo={editingTodo}
        theme={theme as 'dark' | 'light'}
        isMobile={isMobile}
        onSave={saveEdit}
        onClose={() => setEditingTodo(null)}
      />
    </div>
  )
}