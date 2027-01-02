import { useState } from "react";
import { api } from "./api.js";

export default function NewItemPage() {
  const [form, setForm] = useState({
    title: '',
    cleaning_level: '',
    cleaning_area: '',
    type_location: '',
    start_date: '',
    start_time: '',
    payment_method: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setMessage('')
    
    try {
      const data = await api('/items', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      setForm({
        title: '',
        cleaning_level: '',
        cleaning_area: '',
        type_location: '',
        start_date: '',
        start_time: '',
        payment_method: ''
      })
      setMessage(`${data.message}. Номер: ${data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <h1>Новая заявка</h1>
      <form className="card stack" onSubmit={submit} noValidate>
        <label className="field">
          <span>Название</span>
          <input
            name="title"
            value={form.title}
            onChange={change}
            required
            maxLength={150}
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Уровень уборки</span>
          <select
            name="cleaning_level"
            value={form.cleaning_level}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите уровень уборки</option>
            <option value="Поддерживающая">Поддерживающая</option>
            <option value="Генеральная">Генеральная</option>
            <option value="После ремонта">После ремонта</option>
          </select>
        </label>
        <label className="field">
          <span>Зона уборки</span>
          <select
            name="cleaning_area"
            value={form.cleaning_area}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите зону уборки</option>
            <option value="Полы">Полы</option>
            <option value="Кухня">Кухня</option>
            <option value="Мебель">Мебель</option>
            <option value="Всё помещение">Всё помещение</option>
          </select>
        </label>
        <label className="field">
          <span>Тип помещения</span>
          <select
            name="type_location"
            value={form.type_location}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите тип помещения</option>
            <option value="Квартира">Квартира</option>
            <option value="Офис">Офис</option>
          </select>
        </label>
        <label className="field">
          <span>Дата начала уборки</span>
          <input
            type="date"
            name="start_date"
            value={form.start_date}
            onChange={change}
            required
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Время начала уборки</span>
          <input
            type="time"
            name="start_time"
            step={60}
            value={form.start_time}
            onChange={change}
            required
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Способ оплаты</span>
          <select
            name="payment_method"
            value={form.payment_method}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите способ оплаты</option>
            <option value="При посещении">При посещении</option>
            <option value="Переводом по СБП">Переводом по СБП</option>
          </select>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-message" role="status">{message} <a href="/">Мои заявки</a></p>}
        <button className="btn" disabled={saving}>
          {saving ? "Сохранение.." : "Отправить"}
        </button>
      </form>
    </>
  )
}