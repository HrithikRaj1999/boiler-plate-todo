package repository

import (
	"errors"
	"sync"

	"github.com/HrithikRaj1999/todo-server/internal/domain"
	"github.com/google/uuid"
)

var ErrNotFound = errors.New("todo not found")

type TodoRepository interface {
	GetAll() ([]domain.Todo, error)
	GetByID(id string) (domain.Todo, error)
	Create(text string) (domain.Todo, error)
	Update(id string, text string, done bool) (domain.Todo, error)
	Delete(id string) error
}

type InMemoryTodoRepository struct {
	mu    sync.Mutex
	todos map[string]domain.Todo
}

func NewInMemoryTodoRepository() *InMemoryTodoRepository {
	return &InMemoryTodoRepository{
		todos: make(map[string]domain.Todo),
	}
}

func (r *InMemoryTodoRepository) GetAll() ([]domain.Todo, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	list := make([]domain.Todo, 0, len(r.todos))
	for _, t := range r.todos {
		list = append(list, t)
	}
	return list, nil
}

func (r *InMemoryTodoRepository) GetByID(id string) (domain.Todo, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	t, ok := r.todos[id]
	if !ok {
		return domain.Todo{}, ErrNotFound
	}
	return t, nil
}

func (r *InMemoryTodoRepository) Create(text string) (domain.Todo, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	t := domain.Todo{
		ID:   uuid.New().String(),
		Text: text,
		Done: false,
	}
	r.todos[t.ID] = t
	return t, nil
}

func (r *InMemoryTodoRepository) Update(id string, text string, done bool) (domain.Todo, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	t, ok := r.todos[id]
	if !ok {
		return domain.Todo{}, ErrNotFound
	}
	t.Text = text
	t.Done = done
	r.todos[id] = t
	return t, nil
}

func (r *InMemoryTodoRepository) Delete(id string) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	if _, ok := r.todos[id]; !ok {
		return ErrNotFound
	}
	delete(r.todos, id)
	return nil
}
