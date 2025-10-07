import orderByProps from '../orderByProps';

describe('orderByProps', () => {
  // Основной тест, проверяющий смешанную сортировку
  test('should sort properties based on order array and then alphabetically', () => {
    const obj = {
      name: 'мечник',
      health: 10,
      level: 2,
      attack: 80,
      defence: 40,
    };
    const order = ['name', 'level'];
    const expected = [
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  // Тест, когда массив сортировки пуст
  test('should sort all properties alphabetically if order array is empty', () => {
    const obj = {
      name: 'маг',
      defence: 30,
      attack: 100,
    };
    const order = [];
    const expected = [
      { key: 'attack', value: 100 },
      { key: 'defence', value: 30 },
      { key: 'name', value: 'маг' },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  // Тест, когда массив сортировки содержит все ключи
  test('should sort all properties according to order array if it contains all keys', () => {
    const obj = {
      name: 'лучник',
      health: 50,
      level: 3,
    };
    const order = ['level', 'health', 'name'];
    const expected = [
      { key: 'level', value: 3 },
      { key: 'health', value: 50 },
      { key: 'name', value: 'лучник' },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  // Тест на случай, если в массиве order есть ключ, которого нет в объекте
  test('should ignore keys from order array that are not present in the object', () => {
    const obj = {
      name: 'демон',
      attack: 120,
    };
    const order = ['name', 'level', 'attack'];
    const expected = [
      { key: 'name', value: 'демон' },
      { key: 'attack', value: 120 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });
});