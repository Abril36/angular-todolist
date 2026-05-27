import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- Para manejar el texto del input
import { TodoService } from '../../services/todo'; // <-- Tu servicio con ruta corta

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule], // <-- Agregamos FormsModule acá
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css'
})
export class TodoFormComponent {
  // Inyectamos el servicio
  private todoService = inject(TodoService);

  // Variable donde se va a guardar lo que escribas en el cuadro de texto
  nuevaTarea: string = '';

  // Función que se ejecuta al darle al botón "Agregar" o presionar Enter
  agregar() {
    if (this.nuevaTarea.trim() !== '') {
      this.todoService.addTodo(this.nuevaTarea); // Se la mandamos al servicio
      this.nuevaTarea = ''; // Limpiamos el cuadro de texto para la próxima
    }
  }
}