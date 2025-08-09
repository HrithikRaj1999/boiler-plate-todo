package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/HrithikRaj1999/todo-server/internal/handler"
	"github.com/HrithikRaj1999/todo-server/internal/repository"
	"github.com/HrithikRaj1999/todo-server/internal/service"
	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

func main() {
	// deps
	todoRepo := repository.NewInMemoryTodoRepository()
	todoRepo.SeedDummyData()
	todoService := service.NewTodoService(todoRepo)
	todoHandler := handler.NewTodoHandler(todoService)

	// root router
	root := mux.NewRouter().StrictSlash(true)

	// health on root (GET /health)
	root.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"healthy"}`))
	}).Methods("GET")

	// /api subrouter
	api := root.PathPrefix("/api").Subrouter()

	// register todo routes under /api/...
	// (RegisterRoutes should use paths like "/todos", "/todos/{id}", etc.)
	todoHandler.RegisterRoutes(api)

	// CORS
	c := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:5173", "http://localhost:3000"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		AllowCredentials: true, // set false if you don't use cookies
	})

	// wrap the ROOT router
	h := c.Handler(root)

	port := "8080"
	fmt.Printf("🚀 Server starting on :%s\n", port)
	if err := http.ListenAndServe(":"+port, h); err != nil {
		log.Fatal("Server failed to start:", err)
	}
}
