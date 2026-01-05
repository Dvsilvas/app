import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentSection = ({ user }) => {
  const isPremium = user?.subscriptionStatus === 'premium';
  const [isAddingPayment, setIsAddingPayment] = useState(false);

  const paymentMethods = [
    {
      id: 1,
      type: 'card',
      brand: 'Visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2025',
      isDefault: true
    }
  ];

  const billingHistory = [
    {
      id: 1,
      date: '2024-12-12',
      amount: 9.99,
      status: 'paid',
      description: 'Premium Subscription - Monthly'
    },
    {
      id: 2,
      date: '2024-11-12',
      amount: 9.99,
      status: 'paid',
      description: 'Premium Subscription - Monthly'
    },
    {
      id: 3,
      date: '2024-10-12',
      amount: 9.99,
      status: 'paid',
      description: 'Premium Subscription - Monthly'
    }
  ];

  const handleAddPayment = () => {
    setIsAddingPayment(true);
  };

  const handleRemovePayment = (id) => {
    console.log('Remove payment method:', id);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="CreditCard" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">Payment Methods</h2>
            <p className="text-sm text-muted-foreground">Manage your payment information</p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {isPremium ? (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-medium text-foreground">Saved Payment Methods</h3>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={handleAddPayment}
                >
                  Add New
                </Button>
              </div>

              {paymentMethods?.map((method) => (
                <div key={method?.id} className="bg-background rounded-lg p-4 border border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon name="CreditCard" size={24} color="var(--color-primary)" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-heading font-medium text-foreground">
                            {method?.brand} •••• {method?.last4}
                          </h4>
                          {method?.isDefault && (
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Expires {method?.expiryMonth}/{method?.expiryYear}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Trash2"
                      onClick={() => handleRemovePayment(method?.id)}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border">
              <h3 className="font-heading font-medium text-foreground mb-4">Billing History</h3>
              <div className="space-y-3">
                {billingHistory?.map((transaction) => (
                  <div key={transaction?.id} className="bg-background rounded-lg p-4 border border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                          <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{transaction?.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(transaction.date)?.toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-heading font-semibold text-foreground">
                          ${transaction?.amount?.toFixed(2)}
                        </p>
                        <p className="text-sm text-success capitalize">{transaction?.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Shield" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Secure Payment Processing</p>
                  <p className="text-sm text-muted-foreground">
                    All payments are processed securely through Stripe. Your payment information is encrypted and never stored on our servers.
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Icon name="CreditCard" size={32} color="var(--color-muted-foreground)" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              No Payment Methods
            </h3>
            <p className="text-muted-foreground mb-6">
              Upgrade to Premium to add payment methods and access unlimited features
            </p>
            <Button
              variant="default"
              iconName="Crown"
              iconPosition="left"
            >
              Upgrade to Premium
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSection;