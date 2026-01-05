import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const NotificationSection = ({ user, onUpdateNotifications }) => {
  const isPremium = user?.subscriptionStatus === 'premium';
  const [settings, setSettings] = useState({
    dailyReflections: user?.notificationSettings?.dailyReflections ?? true,
    pushNotifications: user?.notificationSettings?.pushNotifications ?? true,
    emailNotifications: user?.notificationSettings?.emailNotifications ?? false,
    reflectionReminders: user?.notificationSettings?.reflectionReminders ?? true,
    deliveryTime: user?.notificationSettings?.deliveryTime || '08:00'
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const timeOptions = [
    { value: '06:00', label: '6:00 AM' },
    { value: '07:00', label: '7:00 AM' },
    { value: '08:00', label: '8:00 AM' },
    { value: '09:00', label: '9:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '12:00', label: '12:00 PM' },
    { value: '18:00', label: '6:00 PM' },
    { value: '20:00', label: '8:00 PM' },
    { value: '21:00', label: '9:00 PM' }
  ];

  const handleCheckboxChange = (name, checked) => {
    setSettings(prev => ({ ...prev, [name]: checked }));
    setSaveSuccess(false);
  };

  const handleTimeChange = (value) => {
    setSettings(prev => ({ ...prev, deliveryTime: value }));
    setSaveSuccess(false);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      onUpdateNotifications?.(settings);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to save notification settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Bell" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">Notification Preferences</h2>
            <p className="text-sm text-muted-foreground">Customize how you receive updates</p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <Checkbox
            label="Daily Reflections"
            description={isPremium 
              ? "Receive full daily reflection notifications" 
              : "Receive daily snippet notifications"}
            checked={settings?.dailyReflections}
            onChange={(e) => handleCheckboxChange('dailyReflections', e?.target?.checked)}
          />

          <Checkbox
            label="Push Notifications"
            description="Get instant notifications on your device"
            checked={settings?.pushNotifications}
            onChange={(e) => handleCheckboxChange('pushNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="Email Notifications"
            description="Receive updates via email"
            checked={settings?.emailNotifications}
            onChange={(e) => handleCheckboxChange('emailNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="Reflection Reminders"
            description="Get reminded to complete your daily reflection"
            checked={settings?.reflectionReminders}
            onChange={(e) => handleCheckboxChange('reflectionReminders', e?.target?.checked)}
          />
        </div>

        <div className="pt-4 border-t border-border">
          <Select
            label="Preferred Delivery Time"
            description="Choose when you'd like to receive your daily notifications"
            options={timeOptions}
            value={settings?.deliveryTime}
            onChange={handleTimeChange}
          />
        </div>

        {!isPremium && (
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">
                  Premium Feature
                </p>
                <p className="text-sm text-muted-foreground">
                  Upgrade to Premium to receive full daily reflection notifications instead of snippets
                </p>
              </div>
            </div>
          </div>
        )}

        {saveSuccess && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3">
            <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            <p className="text-sm text-success font-medium">Notification preferences saved successfully</p>
          </div>
        )}

        <Button
          variant="default"
          onClick={handleSave}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
          fullWidth
        >
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default NotificationSection;