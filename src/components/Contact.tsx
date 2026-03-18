import { useState, type JSX } from 'react'
import type { ContactForm, FormErrors } from '../types'

interface ContactField {
  id: keyof Omit<ContactForm, 'message'>
  placeholder: string
  type: string
  col: string
}

const fields: ContactField[] = [
  { id: 'firstname', placeholder: 'First Name *', type: 'text', col: 'w-full sm:w-1/2' },
  { id: 'lastname', placeholder: 'Last Name *', type: 'text', col: 'w-full sm:w-1/2' },
  { id: 'phone', placeholder: 'Phone Number *', type: 'tel', col: 'w-full sm:w-1/2' },
  { id: 'email', placeholder: 'Email *', type: 'email', col: 'w-full sm:w-1/2' },
  { id: 'subject', placeholder: 'Subject *', type: 'text', col: 'w-full' },
]

const contactInfo = [
  { icon: 'fa-solid fa-phone-volume', label: 'phone', value: '+91 7083260649', href: '#' },
  { icon: 'fa-regular fa-envelope', label: 'email', value: 'manojrpatil1000@gmail.com', href: '#' },
  { icon: 'fa-solid fa-location-dot', label: 'address', value: 'Pune, Maharashtra', href: '#' },
]

const initialForm: ContactForm = {
  firstname: '',
  lastname: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
}

function validate(form: ContactForm): FormErrors {
  const errs: FormErrors = {}
  if (!form.firstname.trim()) errs.firstname = 'First Name is required.'
  if (!form.lastname.trim()) errs.lastname = 'Last Name is required.'
  if (!/^\d{10}$/.test(form.phone))
    errs.phone = 'Phone Number must be 10 digits.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errs.email = 'Please enter a valid email address.'
  if (!form.subject.trim()) errs.subject = 'Subject is required.'
  if (form.message.length < 10)
    errs.message = 'Message must be at least 10 characters.'
  return errs
}

export default function Contact(): JSX.Element {
  const [form, setForm] = useState<ContactForm>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [toast, setToast] = useState<boolean>(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setForm(initialForm)
      setToast(true)
      setTimeout(() => setToast(false), 3500)
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap -mx-3">

          {/* ── contact info ── */}
          <div className="w-full lg:w-1/2 xl:w-5/12 xl:ml-[8.33%] px-3 order-1 lg:order-2 flex items-center">
            <div className="w-full">
              <div className="contact-header mb-5">
                <h2>Let's work together!</h2>
                <p>
                  I design and code beautifully simple things and i love what i do.
                  Just simple like that!
                </p>
              </div>
              <div className="contact-info-list">
                <ul className="p-0">
                  {contactInfo.map((item, i) => (
                    <li key={i} className="list-none flex items-center flex-wrap">
                      <div className="icon-box flex items-center justify-center mr-4">
                        <i className={item.icon}></i>
                      </div>
                      <div className="text-box">
                        <p>{item.label}</p>
                        <a href={item.href}>{item.value}</a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ── form ── */}
          <div className="w-full lg:w-1/2 px-3 order-2 lg:order-1">
            <div className="contact-form-div">
              <form onSubmit={handleSubmit} autoComplete="off">
                <div className="flex flex-wrap -mx-2">

                  {/* text / email / tel fields */}
                  {fields.map((field) => (
                    <div key={field.id} className={`${field.col} px-2`}>
                      <div className="form-input mb-3">
                        <input
                          type={field.type}
                          name={field.id}
                          placeholder={field.placeholder}
                          value={form[field.id]}
                          onChange={handleChange}
                        />
                        {errors[field.id] && (
                          <span className="error-message">{errors[field.id]}</span>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* textarea */}
                  <div className="w-full px-2">
                    <div className="form-input mb-3">
                      <textarea
                        name="message"
                        placeholder="Message *"
                        value={form.message}
                        onChange={handleChange}
                      />
                      {errors.message && (
                        <span className="error-message">{errors.message}</span>
                      )}
                    </div>
                  </div>

                  {/* submit */}
                  <div className="w-full px-2">
                    <div className="form-btn">
                      <button type="submit" className="submit-btn">
                        Send Message
                      </button>
                    </div>
                  </div>

                </div>
              </form>
            </div>
          </div>

        </div>
      </div>

      {toast && (
        <div className="toast-notification">
          Form submitted successfully! ✓
        </div>
      )}
    </section>
  )
}
