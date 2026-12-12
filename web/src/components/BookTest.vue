<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Book } from '../Data/types';
import { mockBooks } from '../Data/book.ts';

const search = ref('');
const selectedBook = ref<Book | null>(null);

const filteredBooks = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return mockBooks;

  return mockBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.genres.some((genre) => genre.toLowerCase().includes(query))
  );
});

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = 'https://placehold.co/300x450?text=No+Cover';
}
</script>

<template>
  <div class="catalog-container">
    <!-- Header & Search -->
    <header class="catalog-header">
      <h1>Book Library</h1>
      <input
        v-model="search"
        type="text"
        placeholder="Search by title, author, or genre..."
        class="search-input"
      />
    </header>

    <!-- Book Grid -->
    <div v-if="filteredBooks.length" class="book-grid">
      <article
        v-for="book in filteredBooks"
        :key="book.id"
        class="book-card"
        @click="selectedBook = book"
      >
        <img
          :src="book.posterUrl"
          :alt="`${book.title} cover`"
          class="book-poster"
          loading="lazy"
          @error="handleImageError"
        />
        <div class="book-info">
          <h2 class="book-title">{{ book.title }}</h2>
          <p class="book-author">{{ book.author }}</p>
          <div class="genre-list">
            <span
              v-for="genre in book.genres.slice(0, 2)"
              :key="genre"
              class="genre-tag"
            >
              {{ genre }}
            </span>
          </div>
        </div>
      </article>
    </div>

    <p v-else class="empty-state">No books matched "{{ search }}".</p>

    <!-- Detail Modal -->
    <Teleport to="body">
      <div
        v-if="selectedBook"
        class="modal-backdrop"
        @click.self="selectedBook = null"
      >
        <div class="modal-content">
          <button
            class="close-btn"
            aria-label="Close modal"
            @click="selectedBook = null"
          >
            ✕
          </button>

          <div class="modal-body">
            <img
              :src="selectedBook.posterUrl"
              :alt="selectedBook.title"
              class="modal-poster"
              @error="handleImageError"
            />

            <div class="modal-details">
              <h2>{{ selectedBook.title }}</h2>
              <h4 v-if="selectedBook.subtitle" class="subtitle">
                {{ selectedBook.subtitle }}
              </h4>
              <p class="author">By {{ selectedBook.author }}</p>
              <p class="description">{{ selectedBook.description }}</p>

              <ul class="meta-list">
                <li><strong>Publisher:</strong> {{ selectedBook.details.publisher }}</li>
                <li><strong>Published:</strong> {{ selectedBook.details.publishedDate }}</li>
                <li><strong>Pages:</strong> {{ selectedBook.details.pages }}</li>
                <li><strong>Language:</strong> {{ selectedBook.details.language.toUpperCase() }}</li>
                <li><strong>ISBN:</strong> {{ selectedBook.details.isbn }}</li>
                <li><strong>Format:</strong> {{ selectedBook.details.format }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.catalog-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: system-ui, -apple-system, sans-serif;
}

.catalog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input {
  padding: 0.65rem 1rem;
  width: 100%;
  max-width: 320px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
}

.book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 1.5rem;
}

.book-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
}

.book-poster {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background: #f1f5f9;
  display: block;
}

.book-info {
  padding: 1rem;
}

.book-title {
  font-size: 1.05rem;
  margin: 0 0 0.25rem;
  color: #0f172a;
}

.book-author {
  font-size: 0.9rem;
  color: #64748b;
  margin: 0 0 0.75rem;
}

.genre-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.genre-tag {
  font-size: 0.75rem;
  background: #f1f5f9;
  color: #334155;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
}

.empty-state {
  text-align: center;
  color: #64748b;
  padding: 3rem 0;
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 50;
}

.modal-content {
  background: #ffffff;
  border-radius: 12px;
  max-width: 720px;
  width: 100%;
  padding: 1.5rem;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
  font-family: system-ui, -apple-system, sans-serif;
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  border: none;
  background: #f1f5f9;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
}

.modal-body {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.modal-poster {
  width: 200px;
  border-radius: 8px;
  object-fit: cover;
}

.modal-details {
  flex: 1;
  min-width: 250px;
}

.subtitle {
  margin: 0.25rem 0;
  color: #475569;
  font-weight: 500;
}

.author {
  color: #64748b;
  margin-bottom: 1rem;
}

.description {
  line-height: 1.5;
  color: #1e293b;
}

.meta-list {
  list-style: none;
  padding: 0;
  margin-top: 1rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  font-size: 0.9rem;
}
</style>