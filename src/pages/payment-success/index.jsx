import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import LumivetaLogo from '../../components/LumivetaLogo';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshUser } = useAuth();
  const sessionId = searchParams.get('session_id');
  
  const [status, setStatus] = useState('checking');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (sessionId) {
      pollPaymentStatus();
    } else {
      setStatus('error');
    }
  }, [sessionId]);

  const pollPaymentStatus = async () => {
    const maxAttempts = 10;
    const pollInterval = 2000;

    if (attempts >= maxAttempts) {
      setStatus('timeout');
      return;
    }

    try {
      const data = await api.getPaymentStatus(sessionId);
      
      if (data.payment_status === 'paid') {
        setStatus('success');
        await refreshUser();
        return;
      } else if (data.status === 'expired') {
        setStatus('expired');
        return;
      }

      // Continue polling
      setAttempts(prev => prev + 1);
      setTimeout(pollPaymentStatus, pollInterval);
    } catch (error) {
      console.error('Error checking payment status:', error);
      setAttempts(prev => prev + 1);
      setTimeout(pollPaymentStatus, pollInterval);
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'checking':
        return (
          <div className="text-center">
            <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
              Processing Payment...
            </h2>
            <p className="text-muted-foreground">
              Please wait while we confirm your subscription
            </p>
          </div>
        );

      case 'success':
        return (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6 gold-glow">
              <Icon name="Crown" size={40} color="#FFD700" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-gold-gradient mb-2">
              Welcome to Premium!
            </h2>
            <p className="text-muted-foreground mb-6">
              Your subscription is now active. Enjoy unlimited spiritual guidance!
            </p>
            <div className="glass rounded-xl p-4 mb-6">
              <h3 className="font-medium text-foreground mb-2">Your Premium Benefits:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={16} color="#10B981" />
                  20 daily reflections
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={16} color="#10B981" />
                  Full 7-part scripture pipeline
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={16} color="#10B981" />
                  Journaling & Field Notes
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={16} color="#10B981" />
                  Priority support
                </li>
              </ul>
            </div>
            <Button
              variant="default"
              fullWidth
              onClick={() => navigate('/main-dashboard')}
              className="gold-glow"
            >
              Start Your Journey
            </Button>
          </div>
        );

      case 'timeout':
      case 'error':
      case 'expired':
        return (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-warning/20 flex items-center justify-center mx-auto mb-6">
              <Icon name="AlertCircle" size={40} color="#FFD700" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
              {status === 'expired' ? 'Session Expired' : 'Verification Pending'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {status === 'expired' 
                ? 'Your payment session has expired. Please try again.'
                : 'We couldn\'t verify your payment immediately. If you were charged, your subscription will be activated shortly.'
              }
            </p>
            <div className="space-y-3">
              <Button
                variant="default"
                fullWidth
                onClick={() => navigate('/main-dashboard')}
              >
                Go to Dashboard
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => navigate('/subscription-plans')}
              >
                View Plans
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Payment Status - Lumiveta</title>
      </Helmet>

      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <LumivetaLogo size="large" className="justify-center" />
          </div>

          <div className="glass rounded-2xl p-8 border border-primary/20">
            {renderContent()}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            © 2026 Go Outdoors, LLC. Lumiveta: Light for your path.
          </p>
        </div>
      </div>
    </>
  );
};

export default PaymentSuccess;
