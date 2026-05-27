import { Injectable } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];

  constructor() {
    // Al arrancar, intentamos cargar las tareas guardadas previamente en el navegador
    const savedTodos = localStorage.getItem('todos_angular');
    if (savedTodos) {
      this.todos = JSON.parse(savedTodos);
    } else {
      // Si no hay nada, dejamos los dos ejemplos por defecto
      this.todos = [
        { id: 1, title: 'Aprender Angular y Tailwind', completed: false, createdAt: new Date().toLocaleString() },
        { id: 2, title: 'Configurar el entorno de desarrollo', completed: true, createdAt: new Date().toLocaleString() }
      ];
      this.saveToLocalStorage();
    }
  }

  getTodos() {
    return this.todos;
  }

  addTodo(title: string) {
    if (!title.trim()) return;
    
    const newTodo: Todo = {
      id: Date.now(),
      title: title,
      completed: false,
      createdAt: new Date().toLocaleString()
    };
    this.todos.push(newTodo);
    this.saveToLocalStorage();
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveToLocalStorage();
  }

  toggleTodo(id: number) {
    const todo = this.todos.find(todo => todo.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveToLocalStorage();
    }
  }

  clearCompleted() {
    this.todos = this.todos.filter(todo => !todo.completed);
    this.saveToLocalStorage();
  }

  clearAll() {
    this.todos = [];
    this.saveToLocalStorage();
  }

  // Función interna para guardar el estado actual en el almacenamiento local
  private saveToLocalStorage() {
    localStorage.setItem('todos_angular', JSON.stringify(this.todos));
  }
}