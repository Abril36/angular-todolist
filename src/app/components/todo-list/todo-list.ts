import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo'; // <--- CAMBIAMOS ESTA RUTA

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoListComponent {
  private todoService = inject(TodoService);

  get todos() {
    return this.todoService.getTodos();
  }

  cambiarEstado(id: number) {
    this.todoService.toggleTodo(id);
  }

  borrarTarea(id: number) {
    this.todoService.deleteTodo(id);
  }
}