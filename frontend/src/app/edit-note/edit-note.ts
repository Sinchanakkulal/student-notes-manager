import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NoteService } from '../services/note.service';
import { Note } from '../models/note.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-edit-note',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './edit-note.html',
  styleUrl: './edit-note.css'
})
export class EditNote implements OnInit {
  private noteService = inject(NoteService);
  private router = inject(Router);

  id = '';
  title = '';
  description = '';
  loading = signal(false);
  errorMsg = signal<string | null>(null);

  ngOnInit(): void {
    const note = this.noteService.activeNote;
    if (!note || !note._id) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.id = note._id;
    this.title = note.title;
    this.description = note.description;
  }

  onSubmit(): void {
    if (!this.title || !this.description) {
      this.errorMsg.set('Title and description are required.');
      return;
    }

    this.loading.set(true);
    this.errorMsg.set(null);

    this.noteService.updateNote(this.id, { title: this.title, description: this.description }).subscribe({
      next: () => {
        this.loading.set(false);
        this.noteService.activeNote = null;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.message || 'Failed to update note. Please try again.');
      }
    });
  }

  onCancel(): void {
    this.noteService.activeNote = null;
    this.router.navigate(['/dashboard']);
  }
}
