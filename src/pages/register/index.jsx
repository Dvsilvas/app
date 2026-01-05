import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import RegistrationForm from './components/RegistrationForm';
import BenefitsSection from './components/BenefitsSection';
import TrustSignals from './components/TrustSignals';

const Register = () => {
  return (
    <>
      <Helmet>
        <title>Create Account - You're Not Alone</title>
        <meta name="description" content="Join our faith-based community for personalized biblical guidance and spiritual support during life's challenges" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name="Heart" size={28} color="var(--color-primary)" />
                </div>
                <span className="font-heading font-semibold text-xl text-foreground">
                  You're Not Alone
                </span>
              </Link>
              <h1 className="font-heading font-semibold text-3xl lg:text-4xl text-foreground mb-3">
                Begin Your Journey of Faith
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Create your account to access personalized biblical guidance and spiritual support
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="order-2 lg:order-1">
                <div className="lg:sticky lg:top-8 space-y-8">
                  <BenefitsSection />
                  <TrustSignals />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="bg-card rounded-2xl shadow-gentle border border-border p-6 lg:p-8">
                  <div className="mb-6">
                    <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
                      Create Your Account
                    </h2>
                    <p className="text-muted-foreground">
                      Join our community in less than 2 minutes
                    </p>
                  </div>

                  <RegistrationForm />

                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-center text-sm text-muted-foreground">
                      Already have an account?{' '}
                      <Link
                        to="/login"
                        className="text-primary hover:underline font-medium"
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>

                  <div className="mt-6 bg-muted/50 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          By creating an account, you'll receive a verification email. Your data is protected with enterprise-grade encryption and will never be shared with third parties.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-xs text-muted-foreground">
                    Protected by SSL encryption and GDPR compliant
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon name="Zap" size={24} color="var(--color-primary)" />
                  </div>
                  <h3 className="font-heading font-medium text-foreground">
                    Instant Access
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Start receiving guidance immediately after email verification
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon name="Gift" size={24} color="var(--color-primary)" />
                  </div>
                  <h3 className="font-heading font-medium text-foreground">
                    Free to Start
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    One daily reflection included with every free account
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon name="TrendingUp" size={24} color="var(--color-primary)" />
                  </div>
                  <h3 className="font-heading font-medium text-foreground">
                    Upgrade Anytime
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Unlock unlimited reflections and premium features when ready
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="border-t border-border mt-12">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                &copy; {new Date()?.getFullYear()} You're Not Alone. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-250">
                  Terms of Service
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-250">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-250">
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Register;