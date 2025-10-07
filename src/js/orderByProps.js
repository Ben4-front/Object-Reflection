export default function orderByProps(obj, order) {
  const orderedProps = [];
  const alphabeticalProps = [];

  // Сначала проходим по объекту и разделяем свойства на две группы
  for (const key in obj) {
    if (order.includes(key)) {
      // Эти свойства обработаем позже, чтобы сохранить порядок
      continue;
    }
    alphabeticalProps.push({ key, value: obj[key] });
  }

  // Сортируем вторую группу по алфавиту
  alphabeticalProps.sort((a, b) => a.key.localeCompare(b.key));

  // Теперь формируем первую группу в указанном порядке
  for (const key of order) {
    // Проверяем, что такое свойство действительно есть в объекте
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      orderedProps.push({ key, value: obj[key] });
    }
  }

  // Объединяем два массива и возвращаем результат
  return [...orderedProps, ...alphabeticalProps];
}