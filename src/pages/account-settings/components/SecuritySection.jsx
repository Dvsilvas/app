import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySection = ({ user, onUpdatePassword, onToggle2FA }) => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(user?.twoFactorEnabled || false);

  const handlePasswordChange = (e) => {
    const { name, value } = e?.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validatePassword = () => {
    const newErrors = {};
    
    if (!passwordData?.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData?.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData?.newPassword?.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/?.test(passwordData?.newPassword)) {
      newErrors.newPassword = 'Password must contain uppercase, lowercase, and number';
    }
    
    if (!passwordData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSavePassword = async () => {
    if (!validatePassword()) return;

    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      onUpdatePassword?.(passwordData);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setIsChangingPassword(false);
      }, 2000);
    } catch (error) {
      setErrors({ submit: 'Failed to update password. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggle2FA = async (checked) => {
    setTwoFactorEnabled(checked);
    onToggle2FA?.(checked);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Shield" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">Security Settings</h2>
            <p className="text-sm text-muted-foreground">Manage your account security</p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              <Icon name="Lock" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-medium text-foreground mb-1">Password</h3>
                <p className="text-sm text-muted-foreground">
                  {isChangingPassword ? 'Update your password' : 'Last changed 30 days ago'}
                </p>
              </div>
            </div>
            {!isChangingPassword && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsChangingPassword(true)}
              >
                Change
              </Button>
            )}
          </div>

          {isChangingPassword && (
            <div className="space-y-4 pt-4 border-t border-border">
              <Input
                label="Current Password"
                type="password"
                name="currentPassword"
                value={passwordData?.currentPassword}
                onChange={handlePasswordChange}
                error={errors?.currentPassword}
                required
                placeholder="Enter current password"
              />

              <Input
                label="New Password"
                type="password"
                name="newPassword"
                value={passwordData?.newPassword}
                onChange={handlePasswordChange}
                error={errors?.newPassword}
                required
                placeholder="Enter new password"
                description="Must be at least 8 characters with uppercase, lowercase, and number"
              />

              <Input
                label="Confirm New Password"
                type="password"
                name="confirmPassword"
                value={passwordData?.confirmPassword}
                onChange={handlePasswordChange}
                error={errors?.confirmPassword}
                required
                placeholder="Confirm new password"
              />

              {errors?.submit && (
                <div className="bg-error/10 border border-error/20 rounded-lg p-4 flex items-start gap-3">
                  <Icon name="AlertCircle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-error">{errors?.submit}</p>
                </div>
              )}

              {saveSuccess && (
                <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                  <p className="text-sm text-success font-medium">Password updated successfully</p>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsChangingPassword(false);
                    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    setErrors({});
                  }}
                  disabled={isSaving}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={handleSavePassword}
                  loading={isSaving}
                  iconName="Save"
                  iconPosition="left"
                  className="flex-1"
                >
                  Update Password
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-start gap-3 mb-4">
            <Icon name="Smartphone" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-heading font-medium text-foreground mb-1">Two-Factor Authentication</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add an extra layer of security to your account
              </p>
              <Checkbox
                label="Enable Two-Factor Authentication"
                description="Require a verification code in addition to your password"
                checked={twoFactorEnabled}
                onChange={(e) => handleToggle2FA(e?.target?.checked)}
              />
            </div>
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Security Tips</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Use a unique password for this account</li>
                <li>• Enable two-factor authentication for added security</li>
                <li>• Never share your password with anyone</li>
                <li>• Change your password regularly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySection;