import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentModal = ({ isOpen, onClose, selectedPlan, billingFrequency }) => {
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const price = billingFrequency === 'annual' 
    ? selectedPlan?.annualPrice 
    : selectedPlan?.monthlyPrice;

  const handlePayment = async () => {
    setIsProcessing(true);
    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false);
      alert('Payment successful! Your premium subscription is now active.');
      onClose();
    }, 2000);
  };

  const countryOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-gentle flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-card rounded-2xl shadow-gentle border border-border overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Complete Your Purchase
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-muted transition-colors duration-250 flex items-center justify-center"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-muted rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-foreground font-medium">
                {selectedPlan?.name} Plan
              </span>
              <span className="font-heading font-bold text-xl text-foreground">
                ${price}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Billed {billingFrequency === 'annual' ? 'annually' : 'monthly'}
            </p>
          </div>

          <div className="mb-6">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
              Payment Method
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('stripe')}
                className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 transition-all duration-250 ${
                  paymentMethod === 'stripe' ?'border-primary bg-primary/5' :'border-border hover:border-primary/30'
                }`}
              >
                <Icon name="CreditCard" size={20} />
                <span className="font-medium">Credit Card</span>
              </button>
              <button
                onClick={() => setPaymentMethod('paypal')}
                className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 transition-all duration-250 ${
                  paymentMethod === 'paypal' ?'border-primary bg-primary/5' :'border-border hover:border-primary/30'
                }`}
              >
                <Icon name="Wallet" size={20} />
                <span className="font-medium">PayPal</span>
              </button>
            </div>
          </div>

          {paymentMethod === 'stripe' && (
            <div className="space-y-4 mb-6">
              <Input
                label="Name on Card"
                type="text"
                placeholder="John Doe"
                value={nameOnCard}
                onChange={(e) => setNameOnCard(e?.target?.value)}
                required
              />
              <Input
                label="Card Number"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(e?.target?.value)}
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Expiry Date"
                  type="text"
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e?.target?.value)}
                  required
                />
                <Input
                  label="CVV"
                  type="text"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e?.target?.value)}
                  required
                />
              </div>
              <Select
                label="Country"
                options={countryOptions}
                value="us"
                onChange={() => {}}
                required
              />
            </div>
          )}

          {paymentMethod === 'paypal' && (
            <div className="bg-muted rounded-lg p-6 mb-6 text-center">
              <Icon name="Wallet" size={48} color="var(--color-primary)" className="mx-auto mb-3" />
              <p className="text-foreground mb-2">
                You will be redirected to PayPal to complete your purchase
              </p>
              <p className="text-sm text-muted-foreground">
                Secure payment processing through PayPal
              </p>
            </div>
          )}

          <div className="bg-primary/5 rounded-lg p-4 mb-6 border border-primary/20">
            <div className="flex items-start gap-3">
              <Icon name="Shield" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium mb-1">
                  Secure Payment Processing
                </p>
                <p className="text-xs text-muted-foreground">
                  Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your data.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              fullWidth
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handlePayment}
              fullWidth
              loading={isProcessing}
              iconName="Lock"
              iconPosition="left"
            >
              {isProcessing ? 'Processing...' : `Pay $${price}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;