"use client";

import { useState, useRef, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Send, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import gsap from "gsap";

export const ContactSection = () => {
  const { contact } = siteContent;
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    empresa: "",
    nombre: "",
    cargo: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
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

    // Mock submission (replace with real API call)
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setFormState("success");

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormState("idle");
        setFormData({ empresa: "", nombre: "", cargo: "", email: "", telefono: "", mensaje: "" });
      }, 3000);
    }, 1500);
  };

  const inputStyle = {
    width: "100%",
    padding: themeConfig.spacing.md,
    fontSize: themeConfig.typography.sizes.base,
    fontFamily: themeConfig.typography.fonts.body,
    color: themeConfig.colors.text.primary,
    background: themeConfig.colors.background.light,
    border: `2px solid ${themeConfig.colors.border.light}`,
    borderRadius: themeConfig.borderRadius.md,
    outline: "none",
    transition: themeConfig.transitions.smooth,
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
        {/* Header */}
        <div className="text-center" style={{ marginBottom: themeConfig.spacing["3xl"] }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <h2
              style={{
                color: themeConfig.colors.primary.main,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
                lineHeight: themeConfig.typography.lineHeights.tight,
              }}>
              {contact.sectionTitle}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              color: themeConfig.colors.text.primary,
              fontSize: themeConfig.typography.sizes.xl,
              fontFamily: themeConfig.typography.fonts.body,
              lineHeight: themeConfig.typography.lineHeights.relaxed,
              maxWidth: "800px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
            className="text-base md:text-lg lg:text-xl">
            {contact.sectionSubtitle}
          </motion.p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              style={{
                background: themeConfig.colors.background.light,
                border: `1px solid ${themeConfig.colors.border.light}`,
                borderRadius: themeConfig.borderRadius.xl,
                padding: themeConfig.spacing["2xl"],
                boxShadow: themeConfig.shadows.lg,
              }}>
              {/* Form Fields */}
              {contact.form.fields.map((field, index) => {
                const isTextarea = field.type === "textarea";
                const fieldValue = formData[field.name as keyof typeof formData] || "";

                return (
                  <div key={field.name} style={{ marginBottom: themeConfig.spacing.lg }}>
                    <label
                      htmlFor={field.name}
                      style={{
                        display: "block",
                        color: themeConfig.colors.text.primary,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        fontWeight: themeConfig.typography.weights.medium,
                        marginBottom: themeConfig.spacing.xs,
                      }}>
                      {field.label}
                      {field.required && <span style={{ color: themeConfig.colors.secondary.orange }}> *</span>}
                    </label>
                    {isTextarea ? (
                      <textarea
                        id={field.name}
                        name={field.name}
                        value={fieldValue}
                        onChange={handleChange}
                        required={field.required}
                        placeholder={field.placeholder}
                        rows={5}
                        style={{ ...inputStyle, resize: "vertical" }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = themeConfig.colors.secondary.orange;
                          e.currentTarget.style.boxShadow = `0 0 0 3px ${themeConfig.colors.secondary.orange}15`;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = themeConfig.colors.border.light;
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                    ) : (
                      <input
                        type={field.type}
                        id={field.name}
                        name={field.name}
                        value={fieldValue}
                        onChange={handleChange}
                        required={field.required}
                        placeholder={field.placeholder}
                        style={inputStyle}
                        onFocus={(e) => {
                          e.target.style.borderColor = themeConfig.colors.secondary.orange;
                          e.target.style.boxShadow = `0 0 0 3px ${themeConfig.colors.secondary.orange}15`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = themeConfig.colors.border.light;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    )}
                  </div>
                );
              })}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={formState === "submitting" || formState === "success"}
                whileHover={{ scale: formState === "idle" || formState === "error" ? 1.02 : 1 }}
                whileTap={{ scale: formState === "idle" || formState === "error" ? 0.98 : 1 }}
                style={{
                  width: "100%",
                  padding: `${themeConfig.spacing.md} ${themeConfig.spacing.xl}`,
                  fontSize: themeConfig.typography.sizes.base,
                  fontFamily: themeConfig.typography.fonts.body,
                  fontWeight: themeConfig.typography.weights.medium,
                  color: themeConfig.colors.text.light,
                  background:
                    formState === "success"
                      ? themeConfig.colors.secondary.green
                      : formState === "error"
                        ? "#dc2626"
                        : themeConfig.colors.secondary.orange,
                  border: "none",
                  borderRadius: themeConfig.borderRadius.md,
                  cursor: formState === "idle" || formState === "error" ? "pointer" : "not-allowed",
                  transition: themeConfig.transitions.smooth,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: themeConfig.spacing.sm,
                  opacity: formState === "submitting" ? 0.7 : 1,
                }}>
                {formState === "idle" && (
                  <>
                    <Send size={20} />
                    {contact.form.submitText}
                  </>
                )}
                {formState === "submitting" && "Enviando..."}
                {formState === "success" && (
                  <>
                    <CheckCircle2 size={20} />
                    {contact.form.successMessage}
                  </>
                )}
                {formState === "error" && (
                  <>
                    <AlertCircle size={20} />
                    {contact.form.errorMessage}
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Right - Meeting Scheduler */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <div
              style={{
                background: `linear-gradient(135deg, ${themeConfig.colors.primary.main}05 0%, ${themeConfig.colors.secondary.orange}05 100%)`,
                border: `1px solid ${themeConfig.colors.border.light}`,
                borderRadius: themeConfig.borderRadius.xl,
                padding: themeConfig.spacing["2xl"],
                boxShadow: themeConfig.shadows.lg,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: themeConfig.spacing.xl,
              }}>
              {/* Header */}
              <div>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: themeConfig.borderRadius.lg,
                    background: `${themeConfig.colors.secondary.orange}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: themeConfig.spacing.md,
                  }}>
                  <Calendar size={32} color={themeConfig.colors.secondary.orange} strokeWidth={1.5} />
                </div>

                <h3
                  style={{
                    color: themeConfig.colors.primary.main,
                    fontSize: themeConfig.typography.sizes["2xl"],
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.bold,
                    marginBottom: themeConfig.spacing.sm,
                  }}>
                  {contact.meeting.title}
                </h3>

                <p
                  style={{
                    color: themeConfig.colors.text.primary,
                    fontSize: themeConfig.typography.sizes.base,
                    fontFamily: themeConfig.typography.fonts.body,
                    lineHeight: themeConfig.typography.lineHeights.relaxed,
                  }}>
                  {contact.meeting.description}
                </p>
              </div>

              {/* Calendly placeholder */}
              <div
                style={{
                  flex: 1,
                  background: themeConfig.colors.background.light,
                  borderRadius: themeConfig.borderRadius.lg,
                  border: `2px dashed ${themeConfig.colors.border.light}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "300px",
                  padding: themeConfig.spacing.xl,
                }}>
                <div style={{ textAlign: "center" }}>
                  <Calendar
                    size={48}
                    color={themeConfig.colors.text.secondary}
                    strokeWidth={1}
                    style={{ margin: "0 auto", marginBottom: themeConfig.spacing.md }}
                  />
                  <p
                    style={{
                      color: themeConfig.colors.text.secondary,
                      fontSize: themeConfig.typography.sizes.base,
                      fontFamily: themeConfig.typography.fonts.body,
                    }}>
                    Calendly integration placeholder
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
