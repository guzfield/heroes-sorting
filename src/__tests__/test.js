import sortHeroesByHealth from '../index';

describe('sortHeroesByHealth', () => {
  test('should sort heroes by health in descending order', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const sorted = sortHeroesByHealth(heroes);

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];

    // toBe не сработает, потому что это разные объекты в памяти
    expect(sorted).toEqual(expected);
    // проверяем, что исходный массив не мутирован
    expect(heroes).not.toBe(sorted);
  });

  test('should return empty array for empty input', () => {
    expect(sortHeroesByHealth([])).toEqual([]);
  });

  test('should work with single hero', () => {
    expect(sortHeroesByHealth([{ name: 'маг', health: 100 }])).toEqual([
      { name: 'маг', health: 100 },
    ]);
  });
});