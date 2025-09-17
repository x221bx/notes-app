import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('can add, edit and delete a note', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/Title/i);
    const contentInput = screen.getByLabelText(/Content/i);
    const addButton = screen.getByText(/Add Note/i);

    // add
    fireEvent.change(titleInput, { target: { value: 'Test' } });
    fireEvent.change(contentInput, { target: { value: 'This is a test' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(screen.getByText('This is a test')).toBeInTheDocument();

    // edit
    const editButton = screen.getByText(/Edit/i);
    fireEvent.click(editButton);
    const saveButton = screen.getByText(/Save/i);
    const titleEdit = screen.getByDisplayValue('Test');
    fireEvent.change(titleEdit, { target: { value: 'Edited' } });
    fireEvent.click(saveButton);
    expect(screen.getByText('Edited')).toBeInTheDocument();

    // delete
    const deleteButton = screen.getByText(/Delete/i);
    fireEvent.click(deleteButton);
    expect(screen.queryByText('Edited')).not.toBeInTheDocument();
});
