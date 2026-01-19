'use client';

import { useState } from 'react';
import { siteContent, themeConfig } from '@/config';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export const Contact = () => {
  const { contact } = siteContent;
  const [formData, setFormData] = useState({
    empresa: '',
    nombre: '',
    cargo: '',
    email: '',
    telefono: '',
    mensaje: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({
        empresa: '',
        nombre: '',
        cargo: '',
        email: '',
        telefono: '',
        mensaje: ''
      });
    }, 3000);
  };

  return (
    <section
      id="contacto"
      style={{
        backgroundColor: themeConfig.colors.background.light,
        paddingTop: themeConfig.spacing['4xl'],
        paddingBottom: themeConfig.spacing['4xl']
      }}
    >
      <Container>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: themeConfig.spacing['3xl'] }}>
          <h2
            style={{
              color: themeConfig.colors.primary.main,
              fontSize: themeConfig.typography.sizes['5xl'],
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              marginBottom: themeConfig.spacing.lg
            }}
            className="text-3xl md:text-4xl lg:text-5xl"
          >
            {contact.sectionTitle}
          </h2>

          <p
            style={{
              color: themeConfig.colors.text.primary,
              fontSize: themeConfig.typography.sizes.xl,
              fontFamily: themeConfig.typography.fonts.body,
              lineHeight: themeConfig.typography.lineHeights.relaxed,
              maxWidth: '800px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
            className="text-lg md:text-xl"
          >
            {contact.sectionSubtitle}
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <h3
                style={{
                  color: themeConfig.colors.primary.main,
                  fontSize: themeConfig.typography.sizes['2xl'],
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.lg
                }}
                className="text-xl md:text-2xl"
              >
                {contact.form.title}
              </h3>

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: themeConfig.spacing.md }}>
                  {contact.form.fields.map((field) => (
                    field.type === 'textarea' ? (
                      <Textarea
                        key={field.name}
                        name={field.name}
                        label={field.label}
                        placeholder={field.placeholder}
                        required={field.required}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        rows={5}
                      />
                    ) : (
                      <Input
                        key={field.name}
                        name={field.name}
                        label={field.label}
                        type={field.type as 'text' | 'email' | 'tel'}
                        placeholder={field.placeholder}
                        required={field.required}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                      />
                    )
                  ))}

                  <Button type="submit" variant="primary" size="lg">
                    {contact.form.submitText}
                  </Button>

                  {status === 'success' && (
                    <p
                      style={{
                        color: themeConfig.colors.secondary.green,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        textAlign: 'center'
                      }}
                    >
                      {contact.form.successMessage}
                    </p>
                  )}

                  {status === 'error' && (
                    <p
                      style={{
                        color: themeConfig.colors.text.accent,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        textAlign: 'center'
                      }}
                    >
                      {contact.form.errorMessage}
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </motion.div>

          {/* Meeting Scheduler */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            id="reunion"
          >
            <Card>
              <div style={{ marginBottom: themeConfig.spacing.md }}>
                <Calendar
                  size={48}
                  color={themeConfig.colors.secondary.orange}
                  strokeWidth={1.5}
                />
              </div>

              <h3
                style={{
                  color: themeConfig.colors.primary.main,
                  fontSize: themeConfig.typography.sizes['2xl'],
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.sm
                }}
                className="text-xl md:text-2xl"
              >
                {contact.meeting.title}
              </h3>

              <p
                style={{
                  color: themeConfig.colors.text.primary,
                  fontSize: themeConfig.typography.sizes.base,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                  marginBottom: themeConfig.spacing.xl
                }}
              >
                {contact.meeting.description}
              </p>

              <div
                style={{
                  backgroundColor: themeConfig.colors.primary.main,
                  borderRadius: themeConfig.borderRadius.md,
                  padding: themeConfig.spacing.xl,
                  textAlign: 'center'
                }}
              >
                <p
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes.base,
                    fontFamily: themeConfig.typography.fonts.body,
                    marginBottom: themeConfig.spacing.md
                  }}
                >
                  [Calendly Integration Placeholder]
                </p>

                <Button
                  variant="secondary"
                  size="lg"
                  href={contact.meeting.calendlyUrl}
                >
                  {contact.meeting.buttonText}
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
