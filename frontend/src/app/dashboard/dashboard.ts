import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NoteService } from '../services/note.service';
import { Note } from '../models/note.model';
import { NgIf, NgFor, DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private authService = inject(AuthService);
  private noteService = inject(NoteService);
  private router = inject(Router);

  userEmail = '';
  notes = signal<Note[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  ngOnInit(): void {
    this.userEmail = this.authService.getUserEmail();
    this.fetchNotes();
  }

  fetchNotes(): void {
    this.loading.set(true);
    this.noteService.getNotes().subscribe({
      next: (data) => {
        this.notes.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set('Failed to fetch notes.');
      }
    });
  }

  onAddNote(): void {
    this.router.navigate(['/add-note']);
  }

  onEditNote(note: Note): void {
    this.noteService.activeNote = note;
    this.router.navigate(['/edit-note']);
  }

  onDeleteNote(id: string | undefined): void {
    if (!id) return;
    
    if (confirm('Are you sure you want to delete this note?')) {
      this.noteService.deleteNote(id).subscribe({
        next: () => {
          this.notes.set(this.notes().filter(note => note._id !== id));
        },
        error: (err) => {
          alert('Failed to delete note. Please try again.');
        }
      });
    }
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
