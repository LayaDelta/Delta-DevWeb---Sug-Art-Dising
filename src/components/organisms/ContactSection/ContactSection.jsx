import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../atoms/Button/Button';
import Input from '../../atoms/Input/Input';
import TextArea from '../../atoms/TextArea/TextArea';
import Title from '../../atoms/Title/Title';
import FormField from '../../molecules/FormField/FormField';
import './ContactSection.css';

const SERVICE_ID = 'service_qvjj2rf';
const TEMPLATE_ID = 'template_101f7i2';
const PUBLIC_KEY = 'UCIm6xoaVqmTFUn5y';

const ContactSection = () => {
  const { t } = useTranslation();
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus(null);

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        form.current.reset();
      })
      .catch(() => {
        setStatus('error');
      })
      .finally(() => setIsSending(false));
  };

  return (
    <section id="contact" className="contact-section section" aria-labelledby="contact-title">
      <div className="contact-container">
        <Title as="h2" text={t('home.contact.title')} className="contact-title" />
        <p className="contact-subtitle" id="contact-subtitle">{t('home.contact.subtitle')}</p>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <FormField label={t('home.contact.nameLabel')} htmlFor="contact-name">
            <Input
              id="contact-name"
              name="user_name"
              autoComplete="name"
              placeholder={t('home.contact.namePlaceholder')}
              required
            />
          </FormField>

          <FormField label={t('home.contact.emailLabel')} htmlFor="contact-email">
            <Input
              id="contact-email"
              type="email"
              name="user_email"
              autoComplete="email"
              placeholder={t('home.contact.emailPlaceholder')}
              required
            />
          </FormField>

          <FormField label={t('home.contact.messageLabel')} htmlFor="contact-message">
            <TextArea
              id="contact-message"
              name="message"
              placeholder={t('home.contact.messagePlaceholder')}
              required
            />
          </FormField>

          <div className="form-actions">
            <Button type="submit" disabled={isSending}>
              {isSending ? t('home.contact.sending') : t('home.contact.send')}
            </Button>
          </div>

          <p className="status-message" role="status" aria-live="polite">
            {status === 'success' && (
              <span className="status-message__text success">{t('home.contact.success')}</span>
            )}
            {status === 'error' && (
              <span className="status-message__text error">{t('home.contact.error')}</span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
