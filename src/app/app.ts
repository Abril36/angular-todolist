import { Component, inject } from '@angular/core';
import { TodoFormComponent } from './components/todo-form/todo-form';
import { TodoListComponent } from './components/todo-list/todo-list';
import { TodoService } from './services/todo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoFormComponent, TodoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'todo-list-app';
  private todoService = inject(TodoService);

  // Funciones de lectura rápidas (Getters) para las estadísticas
  get totalTodos() {
    return this.todoService.getTodos().length;
  }

  get completedTodos() {
    return this.todoService.getTodos().filter(t => t.completed).length;
  }

  get pendingTodos() {
    return this.todoService.getTodos().filter(t => !t.completed).length;
  }

  get progress() {
    const total = this.totalTodos;
    return total > 0 ? Math.round((this.completedTodos / total) * 100) : 0;
  }

  // Métodos que llamarán los botones de abajo
  limpiarCompletadas() {
    this.todoService.clearCompleted();
  }

  limpiarTodo() {
    this.todoService.clearAll();
  }
}