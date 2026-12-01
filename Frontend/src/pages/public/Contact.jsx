import React, { useState } from 'react';
import { Mail, MessageSquare, Send, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/ui';
import useToast from '../../hooks/useToast';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { success: toastSuccess } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toastSuccess('Message Sent!', 'Our support team will get back to you within 24 hours.');
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <Badge variant="primary" className="mb-3">
          Get in Touch
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text dark:text-dark-text tracking-tight">
          We’re Here to Help You Grow
        </h1>
        <p className="mt-4 text-sm sm:text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
          Have a question about FinCoach AI, partnership inquiries, or school/campus workshops? Drop us a note!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Support Information Cards */}
        <div className="space-y-4">
          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-3">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-brand-text dark:text-dark-text mb-1">
              Email Support
            </h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-2">
              Our dedicated learner support desk is always open.
            </p>
            <a href="mailto:support@fincoach.ai" className="text-xs font-semibold text-primary hover:underline">
              support@fincoach.ai
            </a>
          </Card>

          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-brand-text dark:text-dark-text mb-1">
              Response Time
            </h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              We respond to all student and user inquiries within 24 business hours.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-brand-text dark:text-dark-text mb-1">
              Campus Workshops
            </h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-2">
              Interested in FinCoach AI for your college or university?
            </p>
            <a href="mailto:campus@fincoach.ai" className="text-xs font-semibold text-primary hover:underline">
              campus@fincoach.ai
            </a>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-2">
          <Card className="p-8 shadow-md">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-bold text-brand-text dark:text-dark-text">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-xs text-text-secondary dark:text-dark-text-secondary max-w-sm mx-auto">
                  We have received your message and will review it shortly. You can also explore our FAQs or start building your budget right away.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="mt-4"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Your Name"
                    placeholder="Anish Sahoo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <Input
                  label="Subject"
                  placeholder="e.g. Question about student budgets or savings targets"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />

                <Input
                  label="Message"
                  type="textarea"
                  placeholder="Tell us what you need help with..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="mt-2"
                >
                  Send Message <Send className="w-4 h-4 ml-1.5" />
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
