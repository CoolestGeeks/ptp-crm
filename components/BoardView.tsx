import React from 'react';
import { useDroppable, useDraggable, DndContext, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { BoardColumns, Task } from '../types';
import { TaskCard } from './TaskCard';

interface BoardColumnProps {
  column: BoardColumns[keyof BoardColumns];
  onTaskSelect: (task: Task) => void;
  selectedTask: Task | null;
}

const BoardColumn: React.FC<BoardColumnProps> = ({ column, onTaskSelect, selectedTask }) => {
    const { setNodeRef } = useDroppable({
        id: column.id,
    });

    return (
        <div ref={setNodeRef} className="w-80 flex-shrink-0 surface-2 rounded-xl flex flex-col">
            <div className="p-4 flex justify-between items-center">
                <h3 className="font-semibold text-on-surface">{column.title}</h3>
                <span className="text-sm font-medium surface-3 text-on-surface-variant rounded-full px-2 py-0.5">
                    {column.tasks.length}
                </span>
            </div>
            <SortableContext id={column.id} items={column.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                 <div className="p-2 space-y-3 overflow-y-auto flex-1">
                    {column.tasks.map(task => (
                        <SortableTaskCard key={task.id} task={task} onTaskSelect={onTaskSelect} isSelected={selectedTask?.id === task.id}/>
                    ))}
                </div>
            </SortableContext>
        </div>
    );
};

const SortableTaskCard: React.FC<{ task: Task; onTaskSelect: (task: Task) => void; isSelected: boolean }> = ({ task, onTaskSelect, isSelected }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 10 : 0,
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners} onClick={() => onTaskSelect(task)}>
            <TaskCard task={task} isSelected={isSelected}/>
        </div>
    );
};


interface BoardViewProps {
  columns: BoardColumns;
  onTaskSelect: (task: Task) => void;
  selectedTask: Task | null;
}

export const BoardView: React.FC<BoardViewProps> = ({ columns, onTaskSelect, selectedTask }) => {
    const columnOrder: (keyof BoardColumns)[] = ['Backlog', 'Todo', 'In Progress', 'Done'];

    return (
        <div className="flex gap-6 overflow-x-auto pb-4">
            {columnOrder.map(columnId => (
                <BoardColumn key={columnId} column={columns[columnId]} onTaskSelect={onTaskSelect} selectedTask={selectedTask}/>
            ))}
        </div>
    );
};