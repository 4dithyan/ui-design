import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, LoaderCircle } from 'lucide-react';
import { buildEnquiryPayload, buildEnquirySteps, normalizeUrl, services } from './enquiryQuestions.js';
import './project-enquiry.css';

const selectionId = 'services';
const successMessage = 'Thank you for reaching out! We’ve received your project enquiry. Our team will review your requirements and get back to you shortly.';

function toggle(values, value, exclusiveOption) {
  if (values.includes(value)) return values.filter((item) => item !== value);
  if (value === exclusiveOption) return [value];
  return [...values.filter((item) => item !== exclusiveOption), value];
}

function validate(question, value) {
  if (value == null || (typeof value === 'string' ? !value.trim() : !value.length)) {
    return question.optional ? '' : question.options ? 'Choose an answer to continue.' : 'Please fill in this field.';
  }
  if (question.type === 'url' && !normalizeUrl(value.trim())) return 'Enter a valid website address, such as example.com.';
  if (question.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Enter a valid email address.';
  if (question.type === 'tel') {
    const digits = value.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(value.trim()) || digits.length < 7 || digits.length > 15) {
      return 'Enter a valid phone number, with area or country code where needed.';
    }
  }
  return '';
}

function Choice({ name, label, checked, multiple, onChange, describedBy, invalid }) {
  return (
    <label className="enquiry-choice">
      <input type={multiple ? 'checkbox' : 'radio'} name={name} checked={checked}
        onChange={onChange} aria-describedby={describedBy} aria-invalid={invalid || undefined} />
      <span>{label}</span>
    </label>
  );
}

function Question({ question, value, onChange, error, hideLabel }) {
  const id = useId();
  const { label, options, multiple, optional, type, placeholder, autoComplete } = question;
  const errorId = error ? id + '-error' : undefined;
  const inputProps = {
    id, value: value ?? '', placeholder, autoComplete, required: !optional,
    'aria-describedby': errorId, 'aria-invalid': error ? true : undefined,
    onChange: (event) => onChange(event.target.value),
  };
  return (
    <fieldset className="enquiry-question">
      {options ? (
        <>
          <legend className={hideLabel ? 'enquiry-sr-only' : undefined}>{label}</legend>
          {multiple && <p className="enquiry-hint">Select one or more, then press Continue →</p>}
          <div className="enquiry-options">
            {options.map((option) => (
              <Choice key={option} name={id} label={option} multiple={multiple}
                checked={multiple ? (value ?? []).includes(option) : value === option}
                describedBy={errorId} invalid={Boolean(error)}
                onChange={() => onChange(multiple ? toggle(value ?? [], option, question.exclusiveOption) : option)} />
            ))}
          </div>
        </>
      ) : (
        <>
          <label htmlFor={id} className={hideLabel ? 'enquiry-sr-only' : undefined}>
            {label}{optional && <span className="enquiry-optional">Optional</span>}
          </label>
          {type === 'textarea' ? <textarea {...inputProps} rows={4} maxLength={3000} /> :
            <input {...inputProps} type={type === 'url' ? 'text' : type ?? 'text'}
              inputMode={type === 'url' ? 'url' : undefined} maxLength={type === 'url' ? 2048 : 254} />}
        </>
      )}
      {error && <p id={errorId} className="enquiry-error" role="alert">{error}</p>}
    </fieldset>
  );
}

export default function ProjectEnquiry() {
  const [selected, setSelected] = useState([]);
  const [answers, setAnswers] = useState({});
  const [stepId, setStepId] = useState(selectionId);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const headingRef = useRef(null);
  const previousStep = useRef(selectionId);
  const formRef = useRef(null);
  const serviceList = services.filter((service) => selected.includes(service.id));
  const steps = buildEnquirySteps(serviceList, answers);
  const stepIndex = steps.findIndex((step) => step.id === stepId);
  const step = steps[stepIndex];
  const questions = (step.questions ?? []).map((question) => {
    const group = question.group ?? step.id;
    return { question, group, key: group + ':' + question.id };
  });
  const isSelection = step.id === selectionId;
  const isLast = stepIndex === steps.length - 1;
  const progressLabel = submitted ? 'Enquiry submitted' : `Step ${stepIndex + 1} of ${steps.length}`;

  useEffect(() => {
    const current = submitted ? 'submitted' : stepId;
    if (current === previousStep.current) return;
    previousStep.current = current;
    const heading = headingRef.current;
    heading?.focus({ preventScroll: true });
    const bounds = heading?.getBoundingClientRect();
    if (bounds && (bounds.top < 100 || bounds.bottom > window.innerHeight - 24)) {
      heading.scrollIntoView({ block: 'start' });
    }
  }, [stepId, submitted]);

  function clearError(id) {
    setErrors((current) => ({ ...current, [id]: '' }));
    setSubmissionError('');
  }

  function updateAnswer(group, id, key, value) {
    setAnswers((current) => ({ ...current, [group]: { ...current[group], [id]: value } }));
    clearError(key);
    const q = step.questions?.find((item) => item.id === id);
    if (q?.options && stepIndex < steps.length - 1) {
      setTimeout(() => goTo(stepIndex + 1), 320);
    }
  }

  function goTo(index) {
    setErrors({});
    setSubmissionError('');
    setStepId(steps[index].id);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = {};
    if (isSelection && !selected.length) nextErrors.services = 'Choose at least one service to continue.';
    for (const { question, group, key } of questions) {
      const error = validate(question, answers[group]?.[question.id]);
      if (error) nextErrors[key] = error;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }
    if (!isLast) {
      goTo(stepIndex + 1);
      return;
    }
    const endpoint =
      import.meta.env.VITE_PROJECT_ENQUIRY_ENDPOINT?.trim() ||
      'https://script.google.com/macros/s/AKfycbyG6yzbNpt8qL7ApRepyh-US0VlS666o7mYNXV73mU-0IdGKBoeEPgeqSS27doKV-Aq_Q/exec';
    const payload = buildEnquiryPayload(serviceList, answers);
    const briefText =
      payload.notes ||
      Object.values(payload.serviceAnswers || {})
        .flatMap((obj) => Object.values(obj || {}))
        .filter(Boolean)
        .join(' | ');
    const sheetPayload = {
      name: payload.contact?.name || '',
      email: payload.contact?.email || '',
      phone: payload.contact?.phone || '',
      submittedAt: payload.submittedAt,
      selectedServices: (payload.selectedServices || []).map((s) => s.label).join(', '),
      brief: briefText,
      budget: payload.budget || '',
      timeline: payload.timeline || '',
    };
    setSubmitting(true);
    setSubmissionError('');
    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(sheetPayload),
        signal: AbortSignal.timeout(15000),
      });
      setSubmitted(true);
    } catch {
      setSubmissionError('We couldn’t confirm your enquiry. Your answers are still here. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="enquiry-shell">
      <div className="enquiry-header">
        <span className="enquiry-kicker">Project enquiry</span>
        <div className="enquiry-progress">
          <div className="enquiry-progress-label"><span>{progressLabel}</span>{!submitted && <span>{step.stage}</span>}</div>
          <div className="enquiry-progress-track" role="progressbar" aria-label="Enquiry progress"
            aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={submitted ? steps.length : stepIndex + 1}
            aria-valuetext={progressLabel}>
            <div style={{ width: `${submitted ? 100 : (stepIndex + 1) / steps.length * 100}%` }} />
          </div>
        </div>
      </div>
      {submitted ? (
        <div className="enquiry-panel enquiry-success">
          <CircleCheck size={42} aria-hidden="true" />
          <h2 tabIndex={-1} ref={headingRef}>Project enquiry received</h2>
          <p role="status">{successMessage}</p>
        </div>
      ) : (
        <form className="enquiry-panel" ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={submitting}>
          <div className="enquiry-step" key={step.id}>
            <h2 tabIndex={-1} ref={headingRef}>{step.title}</h2>
            {isSelection ? (
              <>
                <fieldset className="enquiry-question">
                  <legend className="enquiry-hint">Select one or more, then press Continue →</legend>
                  <div className="enquiry-options">
                    {services.map(({ id, label }) => (
                      <Choice key={id} name="services" multiple label={label}
                        checked={selected.includes(id)} invalid={Boolean(errors.services)}
                        describedBy={errors.services ? 'enquiry-service-error' : undefined}
                        onChange={() => { setSelected((current) => toggle(current, id)); clearError('services'); }} />
                    ))}
                  </div>
                  {errors.services && <p id="enquiry-service-error" className="enquiry-error" role="alert">{errors.services}</p>}
                </fieldset>
              </>
            ) : (
              <div className="enquiry-fields" inert={submitting}>
                {questions.map(({ question, group, key }) => (
                  <Question key={key} question={question} value={answers[group]?.[question.id]} hideLabel={!isLast}
                    onChange={(value) => updateAnswer(group, question.id, key, value)} error={errors[key]} />
                ))}
              </div>
            )}
          </div>
          {submissionError && <p className="enquiry-error enquiry-submit-error" role="alert">{submissionError}</p>}
          <div className="enquiry-actions">
            {stepIndex > 0 && <button type="button" className="enquiry-back" disabled={submitting} onClick={() => goTo(stepIndex - 1)}>
              <ArrowLeft size={17} aria-hidden="true" /> Back
            </button>}
            <button type="submit" className="enquiry-next" disabled={submitting}>
              {submitting ? 'Submitting…' : isLast ? 'Submit Project Enquiry' : 'Continue'}
              {submitting ? <LoaderCircle className="enquiry-spinner" size={18} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
