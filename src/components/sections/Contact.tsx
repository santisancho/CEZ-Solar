"use client";

import { useState, useRef, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import gsap from "gsap";

const iconMap = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
};

export const ContactSection = () => {
  const { contact } = siteContent;
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (formRef.current) {
      const inputs = formRef.current.querySelectorAll("input, textarea");
      gsap.from(inputs, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    // Simular envío
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setFormState("success");

      // Reset después de 3 segundos
      setTimeout(() => {
        setFormState("idle");
        setFormData({});
        if (formRef.current) {
          formRef.current.reset();
        }
      }, 3000);
    }, 1500);
  };

  return (
    <section
      id="contacto"
      style={{
        backgroundColor: themeConfig.colors.background.light,
        paddingTop: themeConfig.spacing["4xl"],
        paddingBottom: themeConfig.spacing["4xl"],
        position: "relative",
        overflow: "hidden",
      }}>
      {/* Background gradient */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 80% 20%, ${themeConfig.colors.secondary.orange}05, transparent 50%),
                       radial-gradient(circle at 20% 80%, ${themeConfig.colors.secondary.green}08, transparent 50%)`,
          pointerEvents: "none",
        }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <div
          className="grid lg:grid-cols-2 gap-16"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <span
              style={{
                display: "inline-block",
                color: themeConfig.colors.secondary.orange,
                fontSize: themeConfig.typography.sizes.sm,
                fontWeight: themeConfig.typography.weights.bold,
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: themeConfig.spacing.sm,
              }}>
              {contact.badge}
            </span>

            <h2
              style={{
                color: themeConfig.colors.primary.main,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
                lineHeight: themeConfig.typography.lineHeights.tight,
              }}>
              {contact.sectionTitle}
            </h2>

            <p
              style={{
              color: themeConfig.colors.text.primary,
                  fontSize: themeConfig.typography.sizes.lg,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                  marginBottom: themeConfig.spacing.xl,
              }}>
              {contact.description}
            </p>

            {/* Contact Details */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: themeConfig.spacing.lg,
              }}>
              {contact.details.map((detail, index) => {
                const IconComponent = iconMap[detail.icon as keyof typeof iconMap];
                const hasHref = "href" in detail && detail.href;

                const content = (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: themeConfig.spacing.md,
                    }}>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: themeConfig.borderRadius.md,
                        backgroundColor: `${themeConfig.colors.secondary.orange}15`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}>
                      <IconComponent size={24} color={themeConfig.colors.secondary.orange} strokeWidth={1.5} />
                    </div>
                    <span
                      style={{
                        color: themeConfig.colors.text.primary,
                        fontSize: themeConfig.typography.sizes.base,
                        fontFamily: themeConfig.typography.fonts.body,
                      }}>
                      {detail.text}
                    </span>
                  </div>
                );

                if (hasHref) {
                  return (
                    <motion.a
                      key={index}
                      href={"href" in detail ? detail.href : undefined}
                      whileHover={{ x: 5 }}
                      style={{
                        textDecoration: "none",
                        cursor: "pointer",
                      }}>
                      {content}
                    </motion.a>
                  );
                }

                return <div key={index}>{content}</div>;
              })}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              style={{
                backgroundColor: themeConfig.colors.background.light,
                padding: themeConfig.spacing.xl,
                borderRadius: themeConfig.borderRadius.md,
                border: `1px solid rgba(15, 42, 68, 0.1)`,
              }}>
              {contact.form.fields.map((field) => (
                <div
                  key={field.name}
                  style={{
                    marginBottom: themeConfig.spacing.lg,
                  }}>
                  <label
                    htmlFor={field.name}
                    style={{
                      display: "block",
                      marginBottom: themeConfig.spacing.xs,
                      fontWeight: themeConfig.typography.weights.medium,
                      color: themeConfig.colors.primary.main,
                      fontSize: themeConfig.typography.sizes.sm,
                    }}>
                    {field.label}
                    {field.required && <span style={{ color: themeConfig.colors.secondary.orange }}> *</span>}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      rows={field.rows || 4}
                      required={field.required}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: themeConfig.spacing.md,
                        border: `1px solid rgba(15, 42, 68, 0.2)`,
                        borderRadius: themeConfig.borderRadius.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        fontSize: themeConfig.typography.sizes.base,
                        backgroundColor: themeConfig.colors.background.light,
                        color: themeConfig.colors.text.primary,
                        resize: "vertical",
                        outline: "none",
                        transition: "border-color 0.3s ease",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = themeConfig.colors.secondary.orange;
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(15, 42, 68, 0.2)";
                      }}
                    />
                  ) : (
                    <input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: themeConfig.spacing.md,
                        border: `1px solid rgba(15, 42, 68, 0.2)`,
                        borderRadius: themeConfig.borderRadius.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        fontSize: themeConfig.typography.sizes.base,
                        backgroundColor: themeConfig.colors.background.light,
                        color: themeConfig.colors.text.primary,
                        outline: "none",
                        transition: "border-color 0.3s ease",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = themeConfig.colors.secondary.orange;
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(15, 42, 68, 0.2)";
                      }}
                    />
                  )}
                </div>
              ))}

              <motion.button
                type="submit"
                disabled={formState === "submitting"}
                whileHover={{ scale: formState === "idle" ? 1.02 : 1 }}
                whileTap={{ scale: formState === "idle" ? 0.98 : 1 }}
                style={{
                  width: "100%",
                  padding: themeConfig.spacing.md,
                  backgroundColor:
                    formState === "success" ? themeConfig.colors.secondary.green : themeConfig.colors.secondary.orange,
                  color: themeConfig.colors.text.light,
                  border: "none",
                  borderRadius: themeConfig.borderRadius.sm,
                  fontFamily: themeConfig.typography.fonts.body,
                  fontSize: themeConfig.typography.sizes.base,
                  fontWeight: themeConfig.typography.weights.medium,
                  cursor: formState === "submitting" ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  opacity: formState === "submitting" ? 0.7 : 1,
                }}>
                {formState === "submitting"
                  ? "Enviando..."
                  : formState === "success"
                    ? contact.form.successMessage
                    : contact.form.submitText}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
