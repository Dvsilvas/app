import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import WelcomeSection from './components/WelcomeSection';

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/main-dashboard');
    }
  }, [navigate]);

  return (
    <>
      <Helmet>
        <title>Sign In - You're Not Alone</title>
        <meta name="description" content="Sign in to access your personalized faith-based guidance and saved reflections" />
      </Helmet>

      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="hidden lg:block">
              <WelcomeSection />
            </div>

            <div className="w-full max-w-md mx-auto">
              <div className="bg-card rounded-2xl shadow-gentle border border-border p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                    <Icon name="Heart" size={32} color="var(--color-primary)" />
                  </div>
                  <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
                    Sign In to Your Account
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Access your reflections and continue your faith journey
                  </p>
                </div>

                <LoginForm />

                <div className="mt-6">
                  <SocialLogin />
                </div>

                <div className="mt-8 pt-6 border-t border-border text-center">
                  <p className="text-sm text-muted-foreground">
                    Don't have an account?{' '}
                    <Link
                      to="/register"
                      className="text-primary hover:text-primary/80 transition-colors duration-250 font-medium"
                    >
                      Create Account
                    </Link>
                  </p>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-muted-foreground">
                  By signing in, you agree to our{' '}
                  <button className="text-primary hover:text-primary/80 transition-colors duration-250">
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button className="text-primary hover:text-primary/80 transition-colors duration-250">
                    Privacy Policy
                  </button>
                </p>
              </div>

              <div className="lg:hidden mt-8">
                <div className="bg-muted/50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon name="Info" size={20} color="var(--color-primary)" />
                    <h3 className="font-heading font-medium text-foreground">
                      Why Join Us?
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                      <span>Personalized biblical guidance for your struggles</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                      <span>Daily reflections and encouragement</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                      <span>Safe, confidential, and faith-centered</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;