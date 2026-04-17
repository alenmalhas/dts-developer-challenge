import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import '@testing-library/jest-dom';
import { CreateTaskModal } from './components/CreateTaskModal';

test('CreateTaskModal renders correctly and accepts input', () => {
    const handleSubmit = vi.fn();
    const handleClose = vi.fn();

    render(<CreateTaskModal onClose={handleClose} onSubmit={handleSubmit} />);

    // Check title renders
    expect(screen.getByText('Create New Task')).toBeInTheDocument();

    // Type in Title
    const titleInput = screen.getByPlaceholderText('e.g. Process Case File #1234');
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });

    // Submit form
    const submitBtn = screen.getByText('Create Task');
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledWith({
        title: 'Test Task',
        description: undefined,
        dueDate: undefined
    });
});
