import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const PrivacySection = ({ user, onUpdatePrivacy, onDeleteAccount }) => {
  const [privacySettings, setPrivacySettings] = useState({
    dataRetention: user?.privacySettings?.dataRetention ?? true,
    analyticsTracking: user?.privacySettings?.analyticsTracking ?? true,
    shareReflections: user?.privacySettings?.shareReflections ?? false,
    marketingEmails: user?.privacySettings?.marketingEmails ?? false
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleCheckboxChange = (name, checked) => {
    setPrivacySettings(prev => ({ ...prev, [name]: checked }));
    setSaveSuccess(false);
  };

  const handleSavePrivacy = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      onUpdatePrivacy?.(privacySettings);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to save privacy settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText?.toLowerCase() !== 'delete my account') {
      return;
    }
    onDeleteAccount?.();
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Lock" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">Privacy & Data</h2>
            <p className="text-sm text-muted-foreground">Control your data and privacy preferences</p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <h3 className="font-heading font-medium text-foreground">Data Preferences</h3>
          
          <Checkbox
            label="Data Retention"
            description="Keep my reflection history and saved content"
            checked={privacySettings?.dataRetention}
            onChange={(e) => handleCheckboxChange('dataRetention', e?.target?.checked)}
          />

          <Checkbox
            label="Analytics Tracking"
            description="Help us improve by sharing anonymous usage data"
            checked={privacySettings?.analyticsTracking}
            onChange={(e) => handleCheckboxChange('analyticsTracking', e?.target?.checked)}
          />

          <Checkbox
            label="Share Reflections"
            description="Allow anonymous sharing of reflections for community support"
            checked={privacySettings?.shareReflections}
            onChange={(e) => handleCheckboxChange('shareReflections', e?.target?.checked)}
          />

          <Checkbox
            label="Marketing Emails"
            description="Receive updates about new features and special offers"
            checked={privacySettings?.marketingEmails}
            onChange={(e) => handleCheckboxChange('marketingEmails', e?.target?.checked)}
          />
        </div>

        {saveSuccess && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3">
            <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            <p className="text-sm text-success font-medium">Privacy settings saved successfully</p>
          </div>
        )}

        <Button
          variant="default"
          onClick={handleSavePrivacy}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
          fullWidth
        >
          Save Privacy Settings
        </Button>

        <div className="pt-6 border-t border-border">
          <h3 className="font-heading font-medium text-foreground mb-4">Data Management</h3>
          
          <div className="space-y-3">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              fullWidth
            >
              Download My Data
            </Button>

            <Button
              variant="outline"
              iconName="Archive"
              iconPosition="left"
              fullWidth
            >
              Export Reflections
            </Button>
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <div className="bg-error/5 border border-error/20 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <Icon name="AlertTriangle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-medium text-error mb-1">Danger Zone</h3>
                <p className="text-sm text-muted-foreground">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
              </div>
            </div>
          </div>

          {!showDeleteConfirm ? (
            <Button
              variant="destructive"
              iconName="Trash2"
              iconPosition="left"
              onClick={() => setShowDeleteConfirm(true)}
              fullWidth
            >
              Delete Account
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="bg-background rounded-lg p-4 border border-error">
                <p className="text-sm text-foreground mb-4">
                  This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                </p>
                <p className="text-sm font-medium text-foreground mb-2">
                  Please type <span className="font-mono text-error">delete my account</span> to confirm:
                </p>
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e?.target?.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-error"
                  placeholder="Type here..."
                />
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeleteConfirmText('');
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmText?.toLowerCase() !== 'delete my account'}
                  iconName="Trash2"
                  iconPosition="left"
                  className="flex-1"
                >
                  Permanently Delete
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Your Privacy Matters</p>
              <p className="text-sm text-muted-foreground">
                We take your privacy seriously. Your reflections and personal information are encrypted and never shared with third parties. Read our Privacy Policy for more details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacySection;