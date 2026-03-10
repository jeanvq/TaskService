
# TaskService App

![Screenshot 1](./screenshot/test.png)
![Screenshot 2](./screenshot/test2.png)

TaskService App is an Angular application for managing daily tasks with a modern dark theme UI. Features include:

- Add, view, and mark tasks as completed
- Custom pipes for formatting due dates and highlighting overdue tasks
- Custom directive for task appearance (priority and completed)
- RxJS Observables for state management
- Bootstrap 5 styling with vibrant colors and dark mode

## Getting Started

1. Install dependencies:
	```bash
	npm install
	```
2. Start the development server:
	```bash
	npm start
	```
3. Open [http://localhost:4200](http://localhost:4200) in your browser.

## Features
- Add new tasks with description, due date, and priority
- View tasks in a styled list
- Mark tasks as completed
- Visual priority badges and overdue highlighting

## Tech Stack
- Angular
- RxJS
- Bootstrap 5 (dark theme)

## License
MIT

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
