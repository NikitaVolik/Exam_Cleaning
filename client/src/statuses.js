export const statuses = [
  {value: 'new', label: 'Новая'},
  {value: 'active', label: 'Уборка подтверждена'},
  {value: 'completed', label: 'Завершено'}
]

export function statusLabel(value) {
  return statuses.find(status => status.value === value)?.label || value
}