import React, { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    // Состояние для хранения данных (чтобы можно было редактировать имена)
    const [items, setItems] = useState<IItem[]>(initialData);
    // ID элемента, который сейчас редактируется (null, если никто не редактируется)
    const [editingId, setEditingId] = useState<number | null>(null);
    // Текущее значение в инпуте
    const [editValue, setEditValue] = useState<string>('');

    // Сортировка данных для отображения (не меняем исходный state!)
    const sortedItems = [...items].sort((a, b) => {
        if (sorting === 'ASC') {
            return a.id - b.id;
        } else {
            return b.id - a.id;
        }
    });

    // Начало редактирования
    const startEditing = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    // Сохранение (Enter)
    const saveEdit = () => {
        if (editingId !== null) {
            setItems((prev) =>
                prev.map((item) =>
                    item.id === editingId ? { ...item, name: editValue } : item,
                ),
            );
            setEditingId(null);
        }
    };

    // Отмена (Escape)
    const cancelEdit = () => {
        setEditingId(null);
        setEditValue('');
    };

    // Обработка нажатий клавиш
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            saveEdit();
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    };

    return (
        <ul>
            {sortedItems.map((item) => (
                // ВАЖНО: key={item.id}, чтобы React сохранял состояние инпута при сортировке
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            autoFocus // чтобы сразу можно было печатать
                        />
                    ) : (
                        <span onClick={() => startEditing(item)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
