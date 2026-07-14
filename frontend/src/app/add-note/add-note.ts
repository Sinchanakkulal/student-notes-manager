import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NoteService } from '../services/note.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-add-note',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './add-note.html',
  styleUrl: './add-note.css'
})
export class AddNote {
  private noteService = inject(NoteService);
  private router = inject(Router);

  title = '';
  description = '';
  loading = signal(false);
  errorMsg = signal<string | null>(null);

  onSubmit(): void {
    if (!this.title || !this.description) {
      this.errorMsg.set('Title and description are required.');
      return;
    }

    this.loading.set(true);
    this.errorMsg.set(null);

    this.noteService.createNote({ title: this.title, description: this.description }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.message || 'Failed to create note. Please try again.');
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
}
