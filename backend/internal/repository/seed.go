package repository

import (
	"fmt"
	"time"

	"github.com/HrithikRaj1999/todo-server/internal/domain"
)

// SeedDummyData populates the in-memory store with 100 example todos.
func (r *InMemoryTodoRepository) SeedDummyData() {
	r.mu.Lock()
	defer r.mu.Unlock()

	// ensure map is initialized
	if r.todos == nil {
		r.todos = make(map[string]domain.Todo)
	}

	now := time.Now()
	for i := 1; i <= 100; i++ {
		id := fmt.Sprintf("%d", i)
		r.todos[id] = domain.Todo{
			ID:        id,
			Text:      fmt.Sprintf("Todo task number %d", i),
			Done:      i%2 == 0, // match Go struct field
			CreatedAt: now.Add(time.Duration(-i) * time.Hour),
		}
	}
}
