import React, { useEffect, useState } from 'react';
import { Logger } from '@glen-raven/shared';
import MyListView from './MyListView';

export type MyListItem = {
  id: string;
  imageUrl: string;
};

export type MyList = {
  id: string;
  name: string;
  privacy: 'Private' | 'Public';
  createdBy: string;
  updatedAtLabel: string;
  items: MyListItem[];
};

export default function MyListController() {
  const [lists, setLists] = useState<MyList[]>([]);

  useEffect(() => {
    const IMAGE_POOL = [
      'https://cdn.pixabay.com/photo/2012/04/26/22/31/fabric-43354_1280.jpg',
      'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
      'http://cdn.pixabay.com/photo/2019/10/28/23/35/turquoise-4585903_1280.jpg',
      'http://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
      'https://cdn.pixabay.com/photo/2017/10/29/21/41/texture-2900900_1280.jpg',
      'https://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
    ];

    const buildItems = (listId: string, count: number): MyListItem[] =>
      new Array(count).fill(0).map((_, idx) => {
        const img = IMAGE_POOL[Math.floor(Math.random() * IMAGE_POOL.length)];
        return { id: `${listId}-item-${idx + 1}`, imageUrl: img };
      });

    const firstList: MyList = {
      id: 'list-1',
      name: 'Common Items',
      privacy: 'Private',
      createdBy: 'KATHLEEN JONES',
      updatedAtLabel: 'Updated Nov 24 2025',
      items: buildItems('list-1', 8),
    };

    const secondList: MyList = {
      id: 'list-2',
      name: 'Weekly Restock',
      privacy: 'Public',
      createdBy: 'BROOKLYN SIMMONS',
      updatedAtLabel: 'Updated Jan 12 2026',
      items: buildItems('list-2', 6),
    };

    setLists([firstList, secondList]);
  }, []);

  const removeList = (listId: string) => {
    setLists(prev => prev.filter(l => l.id !== listId));
  };

  const duplicateList = (listId: string) => {
    setLists(prev => {
      const src = prev.find(l => l.id === listId);
      if (!src) return prev;

      const newId = `list-${Date.now()}`;
      const copy: MyList = {
        ...src,
        id: newId,
        name: `${src.name} (Copy)`,
        updatedAtLabel: 'Updated Today',
        items: src.items.map((it, i) => ({
          id: `${newId}-item-${i + 1}`,
          imageUrl: it.imageUrl,
        })),
      };

      return [copy, ...prev];
    });
  };

  const addToCart = (listId: string) => {
    Logger.info('MyList', 'Add to cart', listId);
  };

  const addNewList = () => {
    const IMAGE_POOL = [
      'https://cdn.pixabay.com/photo/2012/04/26/22/31/fabric-43354_1280.jpg',
      'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
      'http://cdn.pixabay.com/photo/2019/10/28/23/35/turquoise-4585903_1280.jpg',
      'http://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
      'https://cdn.pixabay.com/photo/2017/10/29/21/41/texture-2900900_1280.jpg',
      'https://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
    ];

    const buildItems = (listId: string, count: number): MyListItem[] =>
      new Array(count).fill(0).map((_, idx) => {
        const img = IMAGE_POOL[Math.floor(Math.random() * IMAGE_POOL.length)];
        return { id: `${listId}-item-${idx + 1}`, imageUrl: img };
      });

    const newId = `list-${Date.now()}`;
    const next: MyList = {
      id: newId,
      name: 'New List',
      privacy: 'Private',
      createdBy: 'YOU',
      updatedAtLabel: 'Updated Today',
      items: buildItems(newId, 8),
    };

    setLists(prev => [next, ...prev]);
  };

  return (
    <MyListView
      lists={lists}
      onAdd={addNewList}
      onRemoveList={removeList}
      onDuplicateList={duplicateList}
      onAddToCart={addToCart}
    />
  );
}
