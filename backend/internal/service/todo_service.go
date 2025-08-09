package service

import (
	"errors"

	"github.com/HrithikRaj1999/todo-server/internal/domain"
	"github.com/HrithikRaj1999/todo-server/internal/repository"
)

var ErrEmptyText = errors.New("todo text cannot be empty")

type TodoService struct {
	repo repository.TodoRepository
}

func NewTodoService(repo repository.TodoRepository) *TodoService {
	return &TodoService{repo: repo}
}

func (s *TodoService) GetAll() ([]domain.Todo, error) {
	return s.repo.GetAll()
}

func (s *TodoService) Create(text string) (domain.Todo, error) {
	if text == "" {
		return domain.Todo{}, ErrEmptyText
	}
	return s.repo.Create(text)
}

func (s *TodoService) Update(id string, text string, done bool) (domain.Todo, error) {
	if text == "" {
		return domain.Todo{}, ErrEmptyText
	}
	return s.repo.Update(id, text, done)
}

func (s *TodoService) Delete(id string) error {
	return s.repo.Delete(id)
}
